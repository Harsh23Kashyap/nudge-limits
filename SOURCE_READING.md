# Source reading and scope

Vasilis Syrgkanis, Stanford MS&E, with courtesy appointments in CS and EE. Official profile and homepage checked 2026-12-16. Original contacted-294 and existing campaign register checked by name/email before intake; clearance saved in sources/identity-clearance.json. No Gmail used and no outreach sent.

Paper: Shiangyi Lin and Vasilis Syrgkanis, Policy Improvement with Terrible but Valid Instruments, arXiv:2611.38506v1. Download and hashes in sources/acquisition.json. All 4,290 extracted layout lines read to EOF, including references and Appendices A–E; 79 PDF pages. Figures 1–3 visually inspected on PDF pages 11–13, and equations/assumptions inspected on pages 20 and 43. Raster files are private source evidence.

The source already gives a finite-step Lipschitz-gradient bound (Proposition 4.2), finite-sample constraints, and covariance-based directions. These are not proposed as new contributions here. The minimum-gradient guarantee is an average first-order guarantee, not individual improvement. Admissibility is required. The finite-sample certificate requires valid approximation and complexity bounds; an arbitrary slider cannot certify these.

Section 2 has uniform X on (0, pi), binary valid instrument, density (1+z(cos x+cos 2x)/3)/pi, true response 3 cos x - cos 2x. Feasible coefficients satisfy a+b=2. Minimum-function selector (1,1), minimum-gradient selector (8/5,2/5), derivatives -1/2 and 8/5. The one-feature covariance direction is -(1/3) sin x with derivative 1/2. Figure 2 covers finite steps through .15; no larger-step or general practical-policy claim follows.

Section 5 proves the unconstrained L2-budget worst-case optimum; it does not explicitly implement a spatially varying pointwise speed envelope. Section 9's positive-gap condition is sufficient and not directly observable from ordinary data. Appendix B.4 already supplies a value-accurate/gradient-wrong counterexample. None of those existing findings is our novelty claim.

The author lab's 18 public repositories were listed via GitHub API; none was identified as this paper's implementation by name/description. This is a limited discovery observation, not proof no source exists. Our experiment will be a transparent independent implementation of a declared extension of the illustrative model, not native-code reproduction.

Contact guidance: homepage says prospective PhD applicants should apply and list faculty interests and that individual PhD-application emails cannot be answered. Stanford office hours guidance is for Stanford students. No recruitment/admission commitment inferred.

Sources: https://vsyrgkanis.com/ ; https://www.cs.stanford.edu/people/vasilis-syrgkanis ; https://arxiv.org/abs/2611.38506v1 ; https://github.com/syrgkanislab
