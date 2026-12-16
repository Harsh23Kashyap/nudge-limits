# Nudge Limits

Across 850 fixed response/cap pairs, pointwise clipping has a negative average first-order effect in 162 cases (19.06%). Uniform rescaling and the unmodified minimum-gradient direction have positive derivatives throughout; doing nothing has derivative zero. The unmodified direction is not always feasible under the added pointwise limit or at the displayed finite steps. Bounded methods have zero observed domain violations.

This is a synthetic diagnostic of an operational modification, not a new estimator or a contradiction of Lin and Syrgkanis. Their direction has a local average guarantee. Clipping changes the direction; uniform rescaling preserves it. Uniform rescaling is a strong ordinary control, not a new algorithm. The first-order value 2s²/5 and its scaled version were known analytically before outcome inspection.

The registered family has 170 compatible-response populations, five caps, four directions and seven finite steps: 23,800 saved finite-step rows. All populations use the paper's instrument mechanism with the authored coefficient sum varied. No sampled observational records, fitted models, clinical subjects or expert labels were used. Census fractions have no population confidence interval.

Collector: 8,192-point midpoint quadrature. Independent validation: closed-form clipping integrals, 16,384-point midpoint and 32,768-interval trapezoid. Maximum differences: closed form 4.99343e-8; midpoint derivative 3.74507e-8; trapezoid derivative 5.61761e-8; finite gain 6.29349e-8. All below the predeclared 1e-6 gate. The first checker failed due to algebra mistakes; its failure and a correction note remain committed, while first collector result bytes remain unchanged. A fresh collector repeat must also match saved bodies before release.

Practical application: review the original, clipped and rescaled nudge under the same envelope, inspect all saved finite steps, and export a source-bound case with a personal note. These controls do not supply unknown causal response information in real data. The true response is known only because this is authored simulation.

Important limits: two trigonometric features and a finite coefficient grid; no claim of prevalence beyond the grid, formal theorem extension, universal advantage of rescaling, individual benefit, valid finite-sample certificate, or improved real decisions. Finite-step gains are numerical structural integrations, not identified observational effects. Paper Proposition 4.2 already supplies a finite-step Lipschitz bound; it is not an invention here.

Source: Shiangyi Lin and Vasilis Syrgkanis, Policy Improvement with Terrible but Valid Instruments, arXiv:2611.38506v1, https://arxiv.org/abs/2611.38506v1 . The independent implementation does not redistribute the paper PDF or third-party implementation.
