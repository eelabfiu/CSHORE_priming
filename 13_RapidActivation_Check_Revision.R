##Early Response during Thermal Challenge
##Summary of GO terms enriched at C1-C3 (Table S9), gene-level comparison of apoptosis regulation genes at C2,
##and number of DEGs relative to Ambient at each time point
##Requires outputs from 07_GE_Challenge_Timeseries.Rmd
suppressMessages(library(dplyr))
t9 <- read.csv("Tables/TableS9_GO_Enrichment_Challenge_Timeseries.csv", check.names = FALSE)

##Adjusted p value column (named "p Adj." or "p Adj. (BH)" depending on table version)
padj_col <- grep("^p Adj", names(t9), value = TRUE)[1]
cat("Table S9 terms per timepoint x treatment x regulation:\n"); print(with(t9, table(paste(Treatment, Regulation), Timepoint)))
ap <- t9[grepl("apopto|cell death", t9$Description), c("Timepoint","Treatment","Regulation","Description","Gene Ratio", padj_col)]
cat("\nApoptosis/cell death terms:\n"); print(ap, row.names = FALSE)
early <- t9 %>% filter(Timepoint %in% c("C1","C2","C3")) %>% group_by(Timepoint, Description) %>%
  summarise(Primed = any(Treatment=="Temperature"), Naive = any(Treatment=="Naive"), .groups="drop")
cat("\nC1-C3 terms enriched in primed only / naive only / both:\n"); print(early %>% group_by(Timepoint) %>% summarise(primed_only=sum(Primed&!Naive), naive_only=sum(Naive&!Primed), both=sum(Primed&Naive)))
cat("\nC2 primed-only terms:\n"); print(early %>% filter(Timepoint=="C2", Primed, !Naive) %>% pull(Description))

##Apoptosis regulation genes at C2 in Naive and Temperature-primed corals
load("Outputs/DE_Chal_Timeseries.RData"); load("Outputs/Acer_GO_annot.rda")
apop_ids <- unique(ap$Description[ap$Timepoint=="C2" & ap$Treatment=="Temperature"])
ids <- unique(t9$ID[t9$Description %in% apop_ids])
g <- unique(go.all$gene[go.all$go_id %in% ids])
w <- all_res_Chal %>% filter(gene %in% g, comparison %in% c("C2: Temperature vs Ambient","C2: Naive vs Ambient","C2: Temperature - Naive")) %>%
  dplyr::select(gene, comparison, log2FoldChange, padj) %>%
  tidyr::pivot_wider(names_from = comparison, values_from = c(log2FoldChange, padj))
sigT <- w$`padj_C2: Temperature vs Ambient` < 0.05
cat("\nC2 genes in primed-enriched apoptosis term(s):", sum(sigT, na.rm=TRUE), "DE in primed;",
    "of these DE in naive too:", sum(sigT & w$`padj_C2: Naive vs Ambient` < 0.05, na.rm=TRUE),
    "; differ primed vs naive (padj<0.05):", sum(sigT & w$`padj_C2: Temperature - Naive` < 0.05, na.rm=TRUE),
    "; same sign in naive:", sum(sigT & sign(w$`log2FoldChange_C2: Naive vs Ambient`)==sign(w$`log2FoldChange_C2: Temperature vs Ambient`), na.rm=TRUE),
    "; median |LFC| primed vs naive:", round(median(abs(w$`log2FoldChange_C2: Temperature vs Ambient`[which(sigT)])),2),
    round(median(abs(w$`log2FoldChange_C2: Naive vs Ambient`[which(sigT)])),2), "\n")
##Number of DEGs relative to Ambient at each time point
cat("\nDEGs vs ambient per timepoint (padj<0.05):\n")
print(all_res_Chal %>% filter(grepl("^C[1-6]: (Temperature|Naive) vs Ambient$", comparison)) %>% group_by(comparison) %>% summarise(n=sum(padj<0.05,na.rm=TRUE)) %>% as.data.frame())
