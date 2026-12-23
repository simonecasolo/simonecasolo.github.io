---
layout: lecture
title: "Appendix B: Subordinators and Distributional Properties"
description: Optional mathematical notes for L5.2, the characterisation of subordinators, Bernstein functions, exact triplets and Laplace exponents of the common families, the compound Poisson approximation of infinite-activity processes, and further reading.
permalink: /notes/fouling/appendix-b/
series: fouling
published: true
toc:
  sidebar: left
reading: []
---

*Optional. These notes carry the mathematical development that L5.2 states without proof.*

## B.1 Characterisation of subordinators
$$X_{t+s} - X_t \;\ge\; 0 \quad \text{for all } t, s \ge 0 ,$$

that is, **non-decreasing paths**. A Lévy process with non-decreasing paths is called a
**subordinator**.

Now ask what that requirement costs in terms of the triplet. The answer is severe, and it is
the reason this section exists.

**Theorem (characterisation of subordinators).** A Lévy process $$X$$ has non-decreasing paths
if and only if its triplet satisfies all of:

1. $$A = 0$$ — **no Gaussian part**;
2. $$\nu\big((-\infty,0)\big) = 0$$ — **the spectrum lives on $$(0,\infty)$$**: there are no
   negative events;
3. $$\int_0^1 x\,\nu(\mathrm{d}x) < \infty$$ — **finite variation**;
4. $$b_0 := b - \int_0^1 x\,\nu(\mathrm{d}x) \ge 0$$ — **non-negative drift**.

Bertoin (1999) §1 is the canonical reference; Sato (1999) Theorem 21.5 states it in the
present notation.

The necessity of each condition is readable:

- **(1)** Brownian motion on any interval, however short, goes both up and down. Add any
  amount of it to any monotone process and the sum decreases somewhere. *A diffusive
  wobble is incompatible with a deposit.* In the figure of §5, all twelve simulated Wiener
  paths decrease somewhere, despite a strongly positive drift.
- **(2)** A negative jump is material leaving the wall instantaneously. If we are modelling
  *deposition*, there is no such event; sloughing must be modelled explicitly, and §1.1
  explains why that is a different model and not a small extension.
- **(3)** A non-decreasing function has finite variation on every compact interval: the
  total variation of the path over $$[0,t]$$ is $$X_t - X_0$$, which is finite. A Lévy
  process has paths of finite variation if and only if $$A = 0$$ and
  $$\int (1\wedge\lvert x\rvert)\,\nu(\mathrm{d}x)<\infty$$. Hence (3) is necessary.
  Conversely, a process with $$\int_0^1 x\,\nu(\mathrm{d}x)=\infty$$ is of infinite variation
  and is not monotone: its jumps, even if all positive, must be compensated by an
  infinitely large negative drift, and its paths oscillate (L5.1 Appendix A, Worked example A.4).
- **(4)** Having removed the compensator, what is left of the drift must not be negative,
  or the path slides downwards between jumps.

**A Lévy process may have infinite variation; a subordinator may not.** The two statements
are different properties of different classes, and they should not be conflated: infinite
variation is generic among Lévy processes with heavy small-jump activity, and monotonicity
excludes it.

So the structure is forced, not chosen. One cannot "add a bit of Brownian noise for
realism" to a deposition model and still have a deposit; one cannot use a symmetric
increment distribution; one cannot use a stable-type spectrum with $$\kappa \ge 1$$. The
family of admissible models is much smaller than the family of Lévy processes, and the
survivors are listed in §3.


## B.2 Bernstein functions

Its properties follow by differentiating under the integral:

$$\Phi'(\theta) = b_0 + \int_0^\infty x e^{-\theta x}\,\nu(\mathrm{d}x) \;\ge\; 0,
\qquad
\Phi''(\theta) = -\int_0^\infty x^2 e^{-\theta x}\,\nu(\mathrm{d}x) \;\le\; 0,$$

and more generally $$(-1)^{n-1}\Phi^{(n)}(\theta) \ge 0$$ for all $$n \ge 1$$. A function with
$$\Phi(0) = 0$$, $$\Phi \ge 0$$ and completely monotone derivative is a **Bernstein function**,
and the correspondence is exact: *the Laplace exponents of subordinators are precisely the
Bernstein functions vanishing at the origin.* This is the analytic face of the structural
theorem above, and it is useful in practice: a candidate $$\Phi$$ can be checked for
admissibility by differentiation, without ever constructing the process.

Note the two readings of $$\Phi'(0) = b_0 + \int_0^\infty x\,\nu(\mathrm{d}x)$$: it is the
mean deposition rate, and it is the slope of $$\Phi$$ at the origin. Every admissible model of
a given mean rate passes through the same tangent line at $$\theta = 0$$ (see the figure in B.3). The
families differ only in how they bend away from it, and that bending is where the
discriminating information lives.
**Worked example B.1 — checking the four conditions**

*Gamma process*, $$\nu(\mathrm{d}x) = \alpha x^{-1}e^{-\beta x}\mathrm{d}x$$ on $$(0,\infty)$$,
$$\alpha = 0.6148$$ per day, $$\beta = 12$$:

1. $$A = 0$$ by construction. ✓
2. The spectrum is supported on $$(0,\infty)$$. ✓
3. $$\int_0^1 x\,\nu(\mathrm{d}x) = 0.05123$$ per day, finite. ✓
4. $$b_0 = 0 \ge 0$$. ✓

So the gamma process is a subordinator. Its Laplace exponent is
$$\Phi(\theta) = \alpha\log(1+\theta/\beta)$$, and the derivatives at
$$\theta = 0, 1, 10$$ (per $$10^{-4}$$ m²K/W) are

$$\Phi' = 0.05123,\; 0.04729,\; 0.02795 \ \ (\ge 0),
\qquad \Phi'' = -0.004269,\; -0.003638,\; -0.001270 \ \ (\le 0),$$

per day — consistent with a Bernstein function, and $$\Phi'(0)$$ is the mean rate from Worked
example A.2 of Appendix A.

*Inverse Gaussian process*, $$\nu(\mathrm{d}x) = \frac{\delta}{\sqrt{2\pi}} x^{-3/2}
e^{-\gamma^2 x/2}\mathrm{d}x$$, with the moment-matched parameters of §3,
$$\delta = 0.04739$$ per day and $$\gamma = 0.9250$$: conditions 1, 2 and 4 hold by the same
reasoning, and $$\int_0^1 x\,\nu(\mathrm{d}x) = 0.03305$$ per day, finite — so condition 3
holds too, despite the $$x^{-3/2}$$ divergence at the origin being much stronger than the
gamma's $$x^{-1}$$. The $$x$$ in the integrand tames it. The two processes differ sharply in
activity near zero and not at all in admissibility.

The name comes from Bochner's subordination: if $$Y$$ is a Lévy process and $$S$$ an independent
subordinator, then $$Y_{S_t}$$ is again a Lévy process, with $$S$$ acting as a random clock. The
interpretation worth keeping is that the subordinator measures **how much damage-relevant
time has elapsed**, which is not calendar time. Çinlar (1977) built shock-and-wear models on
exactly this idea; for fouling, "damage time" running faster at high film temperature and
slower at high shear is the content of the threshold models of L3.2.

---


## B.3 The families: exact triplets and Laplace exponents

All four below are subordinators: $$A = 0$$, $$\nu$$ on $$(0,\infty)$$, finite variation,
$$b_0 = 0$$ unless stated.

| family | Lévy measure $$\nu(\mathrm{d}x)$$ | activity | $$\Phi(\theta)$$ | mean rate |
|---|---|---|---|---|
| compound Poisson (exponential sizes) | $$\lambda a^{-1} e^{-x/a}\mathrm{d}x$$ | finite, $$\lambda$$ | $$\dfrac{\lambda\theta a}{1+\theta a}$$ | $$\lambda a$$ |
| gamma | $$\alpha x^{-1} e^{-\beta x}\mathrm{d}x$$ | infinite | $$\alpha\log\!\left(1+\dfrac{\theta}{\beta}\right)$$ | $$\alpha/\beta$$ |
| inverse Gaussian | $$\dfrac{\delta}{\sqrt{2\pi}}\,x^{-3/2} e^{-\gamma^2 x/2}\mathrm{d}x$$ | infinite | $$\delta\!\left(\sqrt{\gamma^2+2\theta}-\gamma\right)$$ | $$\delta/\gamma$$ |
| tempered stable ($$0<\kappa<1$$) | $$C x^{-1-\kappa} e^{-\beta x}\mathrm{d}x$$ | infinite | $$\dfrac{C\,\Gamma(1-\kappa)}{\kappa}\Big[(\beta+\theta)^{\kappa}-\beta^{\kappa}\Big]$$ | $$C\,\Gamma(1-\kappa)\beta^{\kappa-1}$$ |

Read the first column physically, as spectra of deposition-event sizes:

- **Compound Poisson** — *fouling arrives in chunks*. A finite number of events per year,
  each of appreciable size, nothing in between. The pedagogical entry point, because every
  term can be drawn on a blackboard, and the right model when the physics really is
  event-driven: periodic sloughing and re-deposition, slug flow, upsets.
- **Gamma** — *countless tiny events with an exponential cut-off at large size*. The
  $$x^{-1}$$ gives infinite activity; the $$e^{-\beta x}$$ makes very large events negligible.
  This is the default in the degradation literature, and the reason is as much practical as
  physical: its increments are Gamma distributed, so likelihoods are closed-form.
- **Inverse Gaussian** — *the first-passage time of a Brownian motion with drift*. Its
  spectrum, $$x^{-3/2}$$, is more strongly divergent at the origin than the gamma's, so it has
  even more small-event activity, and its increments are more strongly right-skewed. It
  arises naturally wherever the degradation increment is itself the time taken for some
  underlying diffusion to reach a level.
- **Tempered stable** — *a power-law spectrum with an exponential taper*. The exponent
  $$\kappa$$ tunes the small-event activity continuously: $$\kappa \to 0$$ recovers the gamma,
  $$\kappa = 1/2$$ is the inverse Gaussian, $$\kappa \to 1$$ approaches the infinite-variation
  boundary. Rosiński (2007) is the standard construction.

Two remarks tie the table together. The gamma and inverse Gaussian processes are both
**exponential dispersion models** in the sense of Jørgensen (1987), which is why their
likelihoods behave so similarly in fitting; and the positive stable laws underlying the
tempered stable family are the ones Hougaard (1986) used for heterogeneous-population
survival models.

**Worked example B.2 — matching all four to one mean and one variance**

Fix the mean deposition rate at the illustrative value $$m = 18.7 \times 10^{-4}$$
m²K/W per year, and choose a coefficient of variation of 0.25 over one year — a teaching
choice, not a measurement — so that the variance rate is
$$v = (0.25 \times 18.7)^2 = 21.86\;(10^{-4}\,\mathrm{m^2K/W})^2$$ per year and the standard
deviation of one year's accumulation is $$4.67 \times 10^{-4}$$ m²K/W. Each family has exactly
two free parameters, so $$m$$ and $$v$$ pin them all:

| family | matching equations | result |
|---|---|---|
| compound Poisson | $$\lambda a = m$$, $$2\lambda a^2 = v$$ | $$a = v/2m = 0.5844$$, $$\lambda = 32.0$$ yr⁻¹ |
| gamma | $$\alpha/\beta = m$$, $$\alpha/\beta^2 = v$$ | $$\beta = m/v = 0.8556$$, $$\alpha = 16.0$$ yr⁻¹ |
| inverse Gaussian | $$\delta/\gamma = m$$, $$\delta/\gamma^3 = v$$ | $$\gamma = \sqrt{m/v} = 0.9250$$, $$\delta = 17.3$$ yr⁻¹ |
| tempered stable, $$\kappa = 0.3$$ | $$C\Gamma(1-\kappa)\beta^{\kappa-1} = m$$, $$C\Gamma(2-\kappa)\beta^{\kappa-2} = v$$ | $$\beta = (1-\kappa)m/v = 0.5989$$, $$C = 0.02757$$ d⁻¹ |

(Rate parameters are quoted per year, $$\beta$$ and $$\gamma$$ per $$10^{-4}$$ m²K/W, $$a$$ in
$$10^{-4}$$ m²K/W.) Note the compound Poisson result: to match this variance with finite
activity, the model needs 32 events per year of mean size $$0.58 \times 10^{-4}$$ m²K/W. It
*can* match two moments — any of them can — but it must spend its event rate to do so.

Now compare the Laplace exponents. All four are equal at small $$\theta$$, as they must be,
since $$\Phi'(0) = m$$ for all of them:

| $$\theta$$ (per $$10^{-4}$$ m²K/W) | compound Poisson | gamma | inverse Gaussian | tempered stable |
|---|---|---|---|---|
| 0.1 | 1.77 | 1.77 | 1.77 | 1.77 |
| 1 | 11.80 | 12.39 | 13.23 | 12.79 |
| 10 | 27.32 | 40.65 | 62.99 | 51.07 |

$$\Phi$$ in yr⁻¹. The separation at large $$\theta$$ is the separation in small-event activity,
and nothing else.

{% include figure.liquid loading="eager" path="assets/img/fouling/figL5_04_laplace_exponents.png" class="img-fluid rounded z-depth-1" title="Laplace exponents of the four families matched to the same mean and variance rate" caption="Laplace exponents of the four families, matched to the same mean and variance rate (Worked example 3.1). All share the tangent at the origin; they separate at large theta, in proportion to their small-event activity." %}

The large-$$\theta$$ behaviour of $$\Phi$$ is a direct probe of the spectrum near $$x = 0$$, since
$$e^{-\theta x}$$ cuts off everything above $$x \sim 1/\theta$$. A bounded $$\Phi$$ means finite
activity; the growth rate of an unbounded $$\Phi$$ measures how fast $$\nu$$ diverges at the
origin. This is the cleanest diagnostic in the subject, and it is also, honestly, the least
accessible from plant data — $$\theta$$ large means resolving the smallest events.

---


## B.4 Compound Poisson approximation of infinite-activity processes

The compound Poisson process is not merely the simplest family; it is the constructive route
to the others. Take the gamma spectrum and discard every event smaller than $$\varepsilon$$.
What remains has finite total mass
$$\nu((\varepsilon,\infty)) = \alpha E_1(\beta\varepsilon)$$, so it is a compound Poisson
process. The discarded events carried mean rate
$$\int_0^\varepsilon x\,\nu(\mathrm{d}x) = (\alpha/\beta)(1 - e^{-\beta\varepsilon})$$, which we
return to the process as a steady drift so that the mean is untouched. Then let
$$\varepsilon \to 0$$.

$$X^{(\varepsilon)}_t \;=\; \frac{\alpha}{\beta}\big(1-e^{-\beta\varepsilon}\big)\,t
\;+\; \sum_{\text{events} > \varepsilon} x_i
\;\xrightarrow[\varepsilon \to 0]{} \; X_t \quad \text{(gamma process)} .$$

**Worked example B.3 — the limit in numbers**

With $$\alpha = 0.6148$$ per day and $$\beta = 12$$ (the spectrum of L5.1 Figure 1b, mean rate
$$18.7 \times 10^{-4}$$ m²K/W per year):

| $$\varepsilon$$ | event rate (yr⁻¹) | share of the mean carried as drift |
|---|---|---|
| 0.3   | 1.4   | 97.3% |
| 0.1   | 35.5  | 69.9% |
| 0.03  | 173.8 | 30.2% |
| 0.003 | 624.4 | 3.5%  |

$$\varepsilon$$ in $$10^{-4}$$ m²K/W. At $$\varepsilon = 0.3$$ the process is a nearly straight
line with roughly one visible event a year; at $$\varepsilon = 0.003$$ it is 624 events a year
of which almost none are individually visible, and 96.5% of the growth is delivered as
jumps. The mean rate is $$18.7 \times 10^{-4}$$ m²K/W per year at every line of the table.


## B.5 Moments and cumulants

The cumulants of $$X_t$$ follow from $$\Phi$$ by differentiation, $$\kappa_n(X_t)=(-1)^{n-1}t\,\Phi^{(n)}(0)$$, so matching the mean and variance fixes the first two and leaves the third, and with it the skewness of an increment, free. Worked example 5.1 of L5.2 gives the skewness of the gamma and inverse Gaussian increments.

## B.6 Reliability and degradation modelling: notes

**Gamma processes.** The workhorse. Abdel-Hameed (1975) introduced the gamma process as a
model of wear, and van Noortwijk (2009) surveyed thirty years of its use in maintenance
optimisation — dike heightening, coating degradation, corrosion allowance — in a paper that
is still the best single entry point. Lawless and Crowder (2004) added covariates and random
effects, which is the mechanism by which unit-to-unit variability (L5.1 §1.1 replicate
scatter) and operating conditions (L3.2's threshold variables) enter the same model.

**Inverse Gaussian processes.** Wang and Xu (2010) proposed the inverse Gaussian process as
a degradation model with a tractable likelihood, and Ye and Chen (2014) gave it its physical
credentials, showing that it arises as a limit of compound Poisson processes and sits in the
same exponential-dispersion family as the gamma. Zhang and Revie (2016) treat the choice
between them as a model-selection problem, which is the honest framing.

**The general Lévy view.** Abdel-Hameed (1984) worked out life-distribution properties for
devices under a general Lévy wear process — the direct ancestor of §6. Çinlar (1977)
embedded the random clock in a Markov environment, and Esary, Marshall and Proschan (1973)
is the shock-model lineage, in which damage arrives with a counting process; that is the
right frame for sloughing.

**Non-monotone and noisy variants.** Whitmore (1995) is the standard reference for a
degradation process observed with measurement error, and it matters here for a reason
unconnected with whether a Wiener process is admissible: it is where the mathematics of
*observing* degradation through an imperfect instrument is set out. Aalen and Gjessing (2004)
use the Ornstein–Uhlenbeck process where degradation has a reverting component;
Barndorff-Nielsen and Shephard (2001) built the non-Gaussian OU process driven by a
subordinator, and Shu, Feng, Kao and Liu (2016) brought that construction into reliability.
Ye and Xie (2015) and the monograph of Kahle, Mercier and Paroissin (2016) survey the whole
landscape.

**Fouling specifically.** The probabilistic fouling lineage — Zubair, Sheikh and Shaik
(1992), Zubair, Sheikh, Budair and Badar (1997), Sheikh, Zubair, Younas and Budair (2001) —
sits slightly apart from the degradation-modelling literature above: it randomises the
parameters of deterministic fouling curves rather than modelling the increments. Bringing
the two together, with the fouling physics of Lectures 2 to 4 supplying the structure and
the subordinator machinery supplying the stochastics, is what Lecture 6 does. The
first-moment identity used there, and the observability analysis that accompanies it, are in
Casolo, *Heat and Mass Transfer* (under review), arXiv 2611.22808.
