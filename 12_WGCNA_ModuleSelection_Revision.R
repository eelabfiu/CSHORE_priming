##WGCNA Module Selection
##Module-trait correlations (Figure S8): Pearson correlation of module eigengenes with treatment indicators and time point across challenge samples
##Comparison of Naive and Temperature-primed eigengenes for each module: linear mixed effects models (Treatment * Timepoint, Genotype and Challenge Tank as random effects), BH correction across modules
##Requires outputs from 08_GE_Challenge_WGCNA.Rmd
suppressMessages({library(DESeq2); library(WGCNA); library(dplyr); library(lme4); library(lmerTest)})
load("Outputs/DESeqDataSet.rda"); load("Outputs/DE_Chal_WGCNA.rda")
cd <- as.data.frame(colData(TAGdds))[rownames(Chal_modules), ]
tr <- data.frame(Challenged = as.numeric(cd$Treatment != "Ambient"), Primed = as.numeric(cd$Treatment == "Temperature"),
                 Naive = as.numeric(cd$Treatment == "Naive"), Time = as.numeric(factor(cd$Timepoint)))
r <- cor(Chal_modules, tr, use = "p"); p <- corPvalueStudent(r, nrow(Chal_modules))
n <- table(Gene_modules$Module)
tab <- data.frame(Module = rownames(r), nGenes = as.vector(n[rownames(r)]), round(r, 2),
                  pN = signif(p[, "Naive"], 2), pP = signif(p[, "Primed"], 2))
tab$absN_gt_absP <- abs(tab$Naive) > abs(tab$Primed)
tab$diffNP <- round(abs(tab$Naive) - abs(tab$Primed), 2)
cat("Module-trait correlations (Pearson r of eigengene with 0/1 trait, all 162 challenge samples)\n")
print(tab[order(-tab$diffNP), ], row.names = FALSE)
cat("\nModules with |r_Naive|>|r_Primed|:", sum(tab$absN_gt_absP), " of", nrow(tab), "\n")
cat("...and Naive significant (p<0.05):", sum(tab$absN_gt_absP & tab$pN < 0.05), "\n")
cat("...and Naive sig & Primed not sig:", paste(tab$Module[tab$absN_gt_absP & tab$pN < 0.05 & tab$pP >= 0.05], collapse=","), "\n")
cat("...|r_N|-|r_P| >= 0.1:", paste(tab$Module[tab$diffNP >= 0.1], collapse=","), "\n")

##Naive vs Temperature-primed for each module (heated samples only)
cdH <- cd$Treatment %in% c("Naive", "Temperature")
res <- lapply(colnames(Chal_modules), function(m) {
  d <- data.frame(E = Chal_modules[cdH, m], Tr = droplevels(factor(cd$Treatment[cdH])), Tp = factor(cd$Timepoint[cdH]),
                  G = cd$Genotype[cdH], Tank = cd$Tank_Ch[cdH])
  full <- lmer(E ~ Tr * Tp + (1|G) + (1|Tank), data = d, REML = FALSE)
  red  <- lmer(E ~ Tp + (1|G) + (1|Tank), data = d, REML = FALSE)
  a <- anova(red, full)
  aa <- anova(lmer(E ~ Tr * Tp + (1|G) + (1|Tank), data = d))
  data.frame(Module = m, LRT_treatment_any_p = a$`Pr(>Chisq)`[2],
             Tr_p = aa["Tr", "Pr(>F)"], TrxTp_p = aa["Tr:Tp", "Pr(>F)"])
})
res <- bind_rows(res); res$FDR_any <- p.adjust(res$LRT_treatment_any_p, "BH")
res <- res %>% mutate(across(where(is.numeric), ~signif(., 3))) %>% arrange(FDR_any)
cat("\nPrimed vs naive per module (heated samples; LRT for Treatment + Treatment x Timepoint; BH across modules)\n")
print(left_join(res, tab[, c("Module","nGenes","Naive","Primed","diffNP")], by = "Module"), row.names = FALSE)
write.csv(left_join(tab, res, by = "Module"), "Tables/TableSX_WGCNA_ModuleSelection.csv", row.names = FALSE)
