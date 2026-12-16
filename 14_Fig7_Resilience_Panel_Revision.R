##Figure 7 Panel 5: Transcriptional Resilience
##Eigengene distance to the Ambient baseline (absolute difference from the Ambient average for the same genotype and timepoint, as in Table S11)
##for modules where Temperature-primed corals were closer to baseline after peak heating (ME6, ME2, ME9, ME1)
##Requires outputs from 08_GE_Challenge_WGCNA.Rmd
suppressMessages({library(DESeq2); library(dplyr); library(tidyr); library(ggplot2); library(plotrix)})
load("Outputs/DESeqDataSet.rda"); load("Outputs/DE_Chal_WGCNA.rda")
cd <- as.data.frame(colData(TAGdds))[rownames(Chal_modules), c("Treatment", "Timepoint", "Genotype")]
mods <- c("ME6", "ME2", "ME9", "ME1")
n_genes <- table(Gene_modules$Module)[mods]
d <- cbind(cd, Chal_modules[, mods]) %>% pivot_longer(all_of(mods), names_to = "Module", values_to = "Eig")
amb <- d %>% filter(Treatment == "Ambient") %>% group_by(Module, Timepoint, Genotype) %>% summarise(Amb = mean(Eig), .groups = "drop")
dist <- d %>% filter(Treatment %in% c("Naive", "Temperature")) %>% left_join(amb, by = c("Module", "Timepoint", "Genotype")) %>%
  mutate(Dist = abs(Eig - Amb)) %>%
  group_by(Module, Timepoint, Treatment) %>% summarise(mean = mean(Dist), se = std.error(Dist), .groups = "drop") %>%
  mutate(Treatment = factor(ifelse(Treatment == "Temperature", "Temperature-primed", "Naive"), levels = c("Naive", "Temperature-primed")),
         Module = factor(Module, levels = mods, labels = paste0(mods, " (", n_genes, " genes)")),
         t = as.numeric(factor(Timepoint)))

##Significance marks (Benjamini-Hochberg adjusted, Tables S10 and S11)
s10 <- read.csv("Tables/TableS10_WGCNA_Modules_LME_Timepoint.csv") %>% filter(Module %in% mods, p_BH < 0.05) %>%
  transmute(Module, Timepoint, lab = "*")
s11 <- read.csv("Tables/TableS11_WGCNA_C6_Return_LME.csv") %>% filter(Module %in% mods, Predictor == "Temperature", p_BH < 0.05) %>%
  transmute(Module, Timepoint, lab = "↓")
marks <- bind_rows(s10, s11) %>% group_by(Module, Timepoint) %>% summarise(lab = paste(lab, collapse = " "), .groups = "drop") %>%
  mutate(Module = factor(Module, levels = mods, labels = paste0(mods, " (", n_genes, " genes)"))) %>%
  left_join(dist %>% group_by(Module, Timepoint) %>% summarise(y = max(mean + se), t = first(t), .groups = "drop"), by = c("Module", "Timepoint"))
print(as.data.frame(marks))

cols <- c("Naive" = "#28BBEC", "Temperature-primed" = "#BA1E02")
p <- ggplot(dist, aes(t, mean, colour = Treatment, shape = Treatment)) +
  annotate("rect", xmin = 3.6, xmax = 4.4, ymin = -Inf, ymax = Inf, fill = "grey92") +
  annotate("text", x = 4, y = Inf, label = "peak", vjust = 1.5, size = 3, colour = "grey40") +
  geom_errorbar(aes(ymin = mean - se, ymax = mean + se), width = 0.15, linewidth = 0.5, position = position_dodge(0.25)) +
  geom_line(linewidth = 0.7, position = position_dodge(0.25)) +
  geom_point(size = 2.4, position = position_dodge(0.25)) +
  geom_text(data = marks, aes(t, y, label = lab), inherit.aes = FALSE, vjust = -0.4, size = 4.5, colour = "grey15") +
  facet_wrap(~ Module, nrow = 1, scales = "free_y") +
  scale_x_continuous(breaks = 1:6, labels = paste0("C", 1:6)) +
  scale_y_continuous(expand = expansion(mult = c(0.02, 0.2))) +
  scale_colour_manual(values = cols) + scale_shape_manual(values = c(16, 17)) +
  labs(x = "Thermal challenge time point", y = "Eigengene distance to ambient", colour = NULL, shape = NULL) +
  theme_classic(base_size = 11) +
  theme(legend.position = "top", strip.background = element_blank(), strip.text = element_text(face = "bold"),
        axis.text = element_text(colour = "black"), panel.grid.major.y = element_line(colour = "grey93", linewidth = 0.3))
ggsave("Figures/03_GeneExp/Fig7_Panel5_Resilience_DataDriven.png", p, dpi = 300, width = 11, height = 3.4, units = "in", bg = "white")

##Save plotted values
write.csv(dist %>% select(Module, Timepoint, Treatment, mean, se) %>% mutate(across(c(mean, se), ~round(., 4))),
          "Tables/TableSX_Fig7_Panel5_EigengeneDistance.csv", row.names = FALSE)
