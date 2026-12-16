# Pointwise limits on an instrument-supported nudge

Prospective synthetic diagnostic. Freeze this protocol and implementation before reading aggregate outcomes. Source: Lin and Syrgkanis, arXiv:2611.38506v1, Sections 2, 4, 5. No human, clinical, or learned-model outcomes.

## Question
Does pointwise clipping preserve the average first-order guarantee of the minimum-gradient direction? Compare it with the strong ordinary control of uniformly rescaling that direction. Do not call rescaling a new algorithm or infer general superiority from this census.

## Fixed population family
X uniform on (0,pi); Z balanced binary; p(x|z)=(1+z(cos x+cos 2x)/3)/pi. U is the inverse-CDF percentile minus 1/2 as in Section 2, independent of Z, so the instrument remains valid. g(x)=a cos x+b cos 2x. Moment sum s=a+b is in {-4,-2,-1,1,2,4}. Enumerate a=-8,-7.5,...,8, retaining b=s-a in [-8,8]. No random samples or fitted estimators. Population moments E[ZY]=s/6 leave a,b unidentified.

## Directions and pointwise limit
Minimum-gradient direction d(x)=-(4s/5)sin x-(2s/5)sin 2x. Limit |d(x)|<=c sin x, with c=r*8|s|/5 and r in {.1,.25,.5,.75,1}. This is an authored operational constraint, not a clinical dosing rule.

Methods: (1) unmodified gradient selector, which can violate the new limit; (2) clip d pointwise to [-c sin x,c sin x]; (3) uniform-rescale r*d, a simple ordinary guarantee-preserving control; (4) zero intervention. Clipping has no guaranteed first-order effect claimed in advance. Uniform scaling's original derivative is multiplied by r; this consequence is known analytically before results. Unmodified selector's population derivative is s^2/5 for every compatible response.

## Endpoints and finite steps
For bounded methods use epsilon=t/c, t in {.05,.1,.2,.4,.6,.8,1}. Since sin x <= min(x,pi-x), this keeps X+epsilon*d in [0,pi]. Unmodified results use the same epsilon for comparison and explicitly flag domain violations; do not count inadmissible moves as an operational win. Source cos functions extend to real x but that extension does not grant treatment admissibility.

## Evaluation
Primary: number and fraction of response/cap pairs for which clipped direction's true first-order derivative is < -1e-9, paired against uniform rescaling. Census fractions, no population p-value or sampling CI. Secondary: exact-geometry analytic derivative for unmodified/rescaled; numerical finite gain E[g(X+epsilon*d)-g(X)], proportion locally harmed, speed-limit and domain violations. Report all sums/caps/response coefficients; no selection of favorable cases. Admissibility of bounded directions checked independently.

## Numerical checks
Collector uses composite midpoint quadrature with 8192 points; independent checker uses 16384 and trapezoid 32768, plus exact trigonometric identities and closed-form breakpoints for clipped-direction integrals. Differences and tolerances reported, no silent replacement of first outputs. If insufficient, record a prospective numerical amendment before recollection; keep first run. Do not modify grid after seeing results. Full first results saved before narrative analysis.

## Limits
Finite authored two-feature population family, not a sample benchmark, theorem extension, exhaustive smooth-function proof, or paper replication. No unknown misspecification bound, individual benefit, or clinical certificate. Uniform rescaling is a strong simple control; any tie or negative finding must remain visible. No research may be judged successful merely because clipping fails on an engineered example.

## Preserved correction
The original derivative typo s²/5 above is corrected to 2s²/5. The independent checker also corrected the clipped-region cross coefficient. See FIRST_CHECK_FAILURE.md in the repository. Collector inputs and first outputs were unchanged.
