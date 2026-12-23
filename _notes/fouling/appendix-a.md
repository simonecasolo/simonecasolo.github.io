---
layout: lecture
title: "Appendix A: Mathematical Foundations of Lévy Processes"
description: Optional mathematical notes for L5.1, characteristic functions and infinite divisibility, the formal Lévy–Khintchine theorem and its integrability condition, the Lévy–Itô decomposition and compensation, and finite versus infinite variation.
permalink: /notes/fouling/appendix-a/
series: fouling
published: true
toc:
  sidebar: left
reading: []
---

*Optional. These notes carry the mathematical development that L5.1 states without proof.
Nothing in L5.2 or L6 depends on them beyond the definitions in the main text.*

## A.1 The formal definition and infinite divisibility
### A.1.1 Definition

A stochastic process $$(X_t)_{t \ge 0}$$ is a **Lévy process** if

1. $$X_0 = 0$$ almost surely;
2. **independent increments**: for $$0 \le t_1 < t_2 < \dots < t_n$$ the random variables
   $$X_{t_2} - X_{t_1}, \dots, X_{t_n} - X_{t_{n-1}}$$ are independent;
3. **stationary increments**: the law of $$X_{t+s} - X_t$$ depends on $$s$$ only;
4. **stochastic continuity**: for every $$\epsilon > 0$$,
   $$\mathbb{P}(\lvert X_{t+s} - X_t\rvert > \epsilon) \to 0$$ as $$s \to 0$$;
5. its paths are right-continuous with left limits (càdlàg).

Condition 4 does not say the paths are continuous — they are generally not. It says jumps
do not occur at *predetermined* times: the probability that a jump happens at exactly 14:03
next Tuesday is zero. For a deposit this is exactly right. Sloughing events have no
calendar. Condition 5 says a jump has a well-defined before and after, which is what makes
"the deposit at time $$t$$" unambiguous.

### A.1.2 Infinite divisibility

Here is the consequence that makes the whole theory work. Fix $$t$$ and split $$[0,t]$$ into $$n$$
equal pieces. By stationarity and independence,

$$X_t = \sum_{k=1}^{n} \big( X_{kt/n} - X_{(k-1)t/n} \big)$$

is a sum of $$n$$ independent, identically distributed random variables — for *every* $$n$$. A
distribution with this property is called **infinitely divisible**.

The fouling reading: *the total deposit laid down in a year is the sum of the twelve monthly
deposits, and also the sum of the 365 daily deposits, and also the sum of the 8760 hourly
deposits — and the mathematical family describing it must be closed under that subdivision.*
This is a severe restriction. The uniform distribution is not infinitely divisible; neither
is the binomial. The normal, Poisson, gamma, inverse Gaussian and stable distributions are.
The Lévy–Khintchine formula of §5 is precisely the complete catalogue of the infinitely
divisible laws, and so, through the correspondence above, the complete catalogue of Lévy
processes.

**Worked example A.1 — subdividing a three-day increment**

Take the illustrative gamma process used in Figure 1b, with Lévy measure
$$\nu(\mathrm{d}x) = \alpha x^{-1} e^{-\beta x}\,\mathrm{d}x$$, $$\alpha = 0.6148$$ per day and
$$\beta = 12.0$$ per $$10^{-4}$$ m²K/W. Its increment over a time $$\Delta t$$ is Gamma
distributed with shape $$\alpha \Delta t$$ and scale $$1/\beta$$. Over three days:

- shape $$= 0.6148 \times 3 = 1.8444$$, scale $$= 1/12 = 0.08333$$;
- mean $$= 1.8444 \times 0.08333 = 0.1537 \times 10^{-4}$$ m²K/W;
- standard deviation $$= \sqrt{1.8444} \times 0.08333 = 0.1132 \times 10^{-4}$$ m²K/W.

Now subdivide into 72 hourly increments. Each is Gamma with shape
$$0.6148/24 = 0.02562$$ and the same scale. Seventy-two of them have total shape
$$72 \times 0.02562 = 1.8444$$ — the three-day value, exactly, because the shape parameter is
additive at fixed scale. The subdivision is consistent at every level, which is infinite
divisibility made arithmetic.

Note also what the small shape parameter means physically. With shape $$0.02562$$ an hourly
increment is overwhelmingly likely to be very small and occasionally substantial; the
probability that a three-day increment is below $$0.01 \times 10^{-4}$$ m²K/W — effectively,
that nothing happened in three days — is $$0.0106$$, about one period in a hundred. Quiet
periods are a prediction of the model, not a defect of the data.


### A.1.3 Characteristic functions, and why we use Laplace transforms instead


For a general real-valued Lévy process the natural tool is the characteristic function
$$\mathbb{E}[e^{\mathrm{i}u X_t}]$$. Independence and stationarity give the multiplicative law
$$\mathbb{E}[e^{\mathrm{i}u X_{t+s}}] = \mathbb{E}[e^{\mathrm{i}u X_t}]\,\mathbb{E}[e^{\mathrm{i}u X_s}]$$,
whose only measurable solutions are exponentials in $$t$$. Hence

$$\mathbb{E}\!\left[e^{\mathrm{i}u X_t}\right] = e^{-t\,\psi(u)}$$

for a function $$\psi$$ called the characteristic exponent, which carries all the information
about the process. The transform converts the hard operation (convolution of increment
distributions) into the easy one (multiplication), and converts the structure of the process
into a single function of one variable.

When $$X_t \ge 0$$, as it will be in L5.2, the Laplace transform is better behaved and
is what the subordinator literature uses:

$$\mathbb{E}\!\left[e^{-\theta X_t}\right] = e^{-t\,\Phi(\theta)}, \qquad \theta \ge 0 ,$$

with $$\Phi$$ the **Laplace exponent**. The argument $$\theta$$ has units of inverse resistance,
per $$10^{-4}$$ m²K/W, and $$\Phi$$ has units of inverse time.

**Worked example A.2 — cumulants by differentiating $$\Phi$$**

For the gamma process, $$\Phi(\theta) = \alpha \log(1 + \theta/\beta)$$. Expanding
$$\mathbb{E}[e^{-\theta X_t}] = e^{-t\Phi(\theta)}$$ about $$\theta = 0$$ shows that the
cumulants of $$X_t$$ are $$t$$ times the derivatives of $$\Phi$$ at the origin, with alternating
sign:

$$\mathbb{E}[X_t] = t\,\Phi'(0), \qquad \mathrm{Var}(X_t) = -t\,\Phi''(0).$$

With $$\alpha = 0.6148$$ per day and $$\beta = 12.0$$: $$\Phi'(0) = \alpha/\beta = 0.05123$$ per
day, so the mean three-day increment is $$3 \times 0.05123 = 0.1537$$; and
$$-\Phi''(0) = \alpha/\beta^2 = 0.004269$$, so the variance over three days is
$$3 \times 0.004269 = 0.012808$$ and the standard deviation $$0.1132$$. These reproduce Worked
example 3.1 exactly, as they must — the point being that no integration over the increment
density was needed. Once $$\Phi$$ is known, every moment follows by differentiation, and in
Lecture 6 this is how the first-moment identity is obtained.

---


## A.2 The Lévy–Khintchine theorem in full

**Lévy–Khintchine.** $$X$$ is a Lévy process on $$\mathbb{R}$$ if and only if its characteristic
exponent has the form

$$\psi(u) \;=\; -\mathrm{i}bu \;+\; \tfrac{1}{2}Au^{2} \;-\; \int_{\mathbb{R}\setminus\{0\}}
\Big( e^{\mathrm{i}ux} - 1 - \mathrm{i}ux\,\mathbf{1}_{\{\lvert x\rvert<1\}} \Big)\,\nu(\mathrm{d}x),$$

where $$b \in \mathbb{R}$$, $$A \ge 0$$, and $$\nu$$ is a measure on $$\mathbb{R}\setminus\{0\}$$
satisfying

$$\int_{\mathbb{R}\setminus\{0\}} \big(1 \wedge x^{2}\big)\,\nu(\mathrm{d}x) \;<\; \infty ,
\qquad 1 \wedge x^2 := \min(1, x^2).$$

The triple $$(b, A, \nu)$$ is the **characteristic triplet**, and it is unique: two Lévy
processes with the same triplet have the same law, and every admissible triplet corresponds
to a process. Sato (1999) Theorem 8.1 is the standard statement; Applebaum (2009) §1.2 gives
a readable proof sketch.

Physically:

| element | name | fouling reading |
|---|---|---|
| $$b$$ | drift | the steady, deterministic part of the deposition rate |
| $$A$$ | Gaussian variance rate | a continuous diffusive wobble superposed on the growth |
| $$\nu$$ | Lévy measure | the size spectrum of deposition events |

The integrability condition is not decoration; it is the precise statement of how much
small-event activity a process can have and still exist. Near zero it requires
$$\int_{\lvert x\rvert<1} x^2 \nu(\mathrm{d}x) < \infty$$: the *variance* contributed by small events must
be finite, even though their *number* may be infinite and their *total size* may be infinite.
Away from zero it requires $$\nu(\{\lvert x\rvert \ge 1\}) < \infty$$: large events arrive at a finite
rate. Both are physically transparent. Infinitely many infinitesimal events are allowed, and
are in fact the generic case; infinitely many large ones are not.

The indicator $$\mathbf{1}_{\{\lvert x\rvert<1\}}$$ inside the integral is the **compensator**, and the
cut-off at $$\lvert x\rvert=1$$ is a convention, not physics. Its role is explained in §A.3.1.

**Worked example A.3 — verifying the condition for the gamma spectrum**

Take $$\nu(\mathrm{d}x) = \alpha x^{-1} e^{-\beta x}\,\mathrm{d}x$$ on $$(0,\infty)$$ with
$$\alpha = 0.6148$$ per day, $$\beta = 12.0$$ per $$10^{-4}$$ m²K/W. Three integrals, all
computed numerically:

$$\int_0^1 x^2\,\nu(\mathrm{d}x) = 0.00427, \qquad
\int_1^\infty \nu(\mathrm{d}x) = 2.92 \times 10^{-7}, \qquad
\int_0^1 x\,\nu(\mathrm{d}x) = 0.05123 ,$$

all per day. The first two are finite, so the condition
$$\int (1 \wedge x^2)\nu(\mathrm{d}x) < \infty$$ holds and the triplet $$(0, 0, \nu)$$ defines a
Lévy process. The third is finite too, so the process has finite variation: the deposit has
a total. Its value, $$0.05123 \times 10^{-4}$$ m²K/W per day, is the entire mean deposition
rate to seven figures, because with $$\beta = 12$$ the spectrum has essentially no mass above
$$x=1$$ — one event larger than $$1 \times 10^{-4}$$ m²K/W every 9400 years.

Now the activity. The expected rate of events larger than $$\varepsilon$$ is
$$\nu((\varepsilon,\infty)) = \alpha E_1(\beta\varepsilon)$$, where $$E_1$$ is the exponential
integral:

| $$\varepsilon$$ ($$10^{-4}$$ m²K/W) | $$10^{-1}$$ | $$10^{-2}$$ | $$10^{-3}$$ | $$10^{-6}$$ |
|---|---|---|---|---|
| events per day | 0.10 | 1.02 | 2.37 | 6.61 |

The rate grows without bound as $$\varepsilon \to 0$$, but only logarithmically: lowering the
resolution by three decades from $$10^{-3}$$ to $$10^{-6}$$ multiplies the event count by less
than three. *Countless tiny events* is literally true, and the counting diverges so slowly
that no instrument will ever reveal where the divergence begins.

**Worked example A.4 — one spectrum that fails, one that passes but is not a deposit**

> *(i) Not a Lévy measure.* Let $$\nu(\mathrm{d}x) = x^{-3}\mathrm{d}x$$ near the origin.
> Then
>
> $$\int_\varepsilon^1 x^2 \cdot x^{-3}\,\mathrm{d}x = \log(1/\varepsilon)
> \;=\; 2.303,\; 6.908,\; 13.816 \quad\text{for } \varepsilon = 10^{-1}, 10^{-3}, 10^{-6},$$
>
> which diverges. No Lévy process has this spectrum: the small events would contribute
> infinite *variance* per unit time, and a quantity with infinite variance in every
> interval, however short, is not a deposit.
>
> *(ii) A Lévy process of infinite variation.* Let $$\nu(\mathrm{d}x) = x^{-2}\mathrm{d}x$$
> near the origin, on positive sizes. Now $$\int_0^1 x^2 \cdot x^{-2}\mathrm{d}x = 1 < \infty$$,
> so the process exists. But
>
> $$\int_\varepsilon^1 x \cdot x^{-2}\,\mathrm{d}x = \log(1/\varepsilon)
> \;=\; 2.303,\; 6.908,\; 13.816 ,$$
>
> which diverges: the sum of the jump sizes over any interval is infinite, so the jumps
> must be *compensated* (§A.3) and the process has **infinite variation**. It is a
> perfectly good Lévy process, but it is not monotone: with only positive jumps, its
> compensating drift is infinitely negative, and its paths oscillate. A Lévy process
> *can* have infinite variation; a subordinator, as L5.2 §1 shows, cannot. For fouling
> this case is useful as a warning, not as a model: a deposit with no well-defined total
> thickness is not a deposit anybody can weigh.

---


## A.3 The Lévy–Itô decomposition and compensation

**Lévy–Itô.** Every Lévy process with triplet $$(b, A, \nu)$$ can be written, path by path, as

$$X_t \;=\; \underbrace{bt}_{\text{drift}}
\;+\; \underbrace{\sqrt{A}\,W_t}_{\text{Gaussian}}
\;+\; \underbrace{\int_0^t\!\!\int_{\lvert x\rvert<1} x\,\tilde{N}(\mathrm{d}s,\mathrm{d}x)}_{\text{compensated small jumps}}
\;+\; \underbrace{\int_0^t\!\!\int_{\lvert x\rvert\ge 1} x\,N(\mathrm{d}s,\mathrm{d}x)}_{\text{large jumps}},$$

where $$W$$ is a standard Brownian motion, $$N$$ is a Poisson random measure on
$$[0,\infty) \times (\mathbb{R}\setminus\{0\})$$ with intensity $$\mathrm{d}s\,\nu(\mathrm{d}x)$$,
and $$\tilde{N}(\mathrm{d}s,\mathrm{d}x) = N(\mathrm{d}s,\mathrm{d}x) - \mathrm{d}s\,\nu(\mathrm{d}x)$$
is $$N$$ with its mean removed. The four terms are independent.

Unwrapped, $$N$$ is the book-keeping of events: $$N([0,t] \times B)$$ counts how many deposition
events of size in $$B$$ have occurred by time $$t$$, and its intensity says that events of size
in $$\mathrm{d}x$$ arrive at rate $$\nu(\mathrm{d}x)$$ per unit time, independently of everything
else. This is Kingman's (1993) Poisson process on a product space, chapters 2–3.

The fouling reading of the four terms, in order:

1. **a steady deposition rate** — the part that a Kern–Seaton or threshold model would
   capture;
2. **a diffusive wobble** — continuous, symmetric, equally likely up or down;
3. **countless tiny events** — the infinite-activity dust of micron-scale sticking events,
   with their mean subtracted;
4. **rare large ones** — the sloughing-scale events that a plant operator notices.

### A.3.1 Why the small jumps need compensating

In term 3 the small jumps appear against $$\tilde{N} = N - \mathrm{d}s\,\nu$$, the Poisson
random measure with its mean subtracted, rather than against $$N$$ itself. The reason is pure
convergence. The sum of all small jumps over $$[0,t]$$,

$$\sum_{s \le t, \,\lvert\Delta X_s\rvert < 1} \Delta X_s ,$$

has expectation $$t\int_{\lvert x\rvert<1} x\,\nu(\mathrm{d}x)$$, and when that integral diverges the sum
diverges with it. Subtracting the mean rate leaves a martingale whose variance,
$$t\int_{\lvert x\rvert<1}x^2 \nu(\mathrm{d}x)$$, is finite by the Lévy–Khintchine condition — so the
compensated sum converges even when the raw sum does not.

**Worked example A.5 — when compensation is unavoidable, and when it is cosmetic**

> For the gamma spectrum of Worked example A.3, $$\int_0^1 x\,\nu(\mathrm{d}x) = 0.05123$$
> per day, finite. The raw sum converges, compensation is unnecessary, and the process can
> be written in the simpler finite-variation form
>
> $$X_t = b_0 t + \int_0^t\!\!\int_{(0,\infty)} x\,N(\mathrm{d}s,\mathrm{d}x),
> \qquad b_0 = b - \int_{\lvert x\rvert<1} x\,\nu(\mathrm{d}x),$$
>
> with $$b_0$$ the **drift after removing the compensator**. For the gamma process
> $$b_0 = 0$$: it is pure jump, with no steady component at all.
>
> Now take a stable-type spectrum $$\nu(\mathrm{d}x) \propto x^{-1-\kappa}\mathrm{d}x$$ with
> $$\kappa = 1.5$$. Then
>
> $$\int_\varepsilon^1 x\,\nu(\mathrm{d}x) \;\propto\; 2\big(\varepsilon^{-1/2} - 1\big)
> \;=\; 4.32,\; 18.0,\; 198.0 \quad \text{for } \varepsilon = 10^{-1}, 10^{-2}, 10^{-4},$$
>
> which diverges as $$\varepsilon \to 0$$: the raw jump sum does not exist and the
> compensator is load-bearing. The dividing line is $$\kappa = 1$$: spectra with
> $$\kappa < 1$$ have finite variation, those with $$1 \le \kappa < 2$$ do not.

**Variation, and what it does and does not say about monotonicity.** *Finite* variation
means that the sum of the absolute jump sizes (and the drift) over an interval converges;
the path then has a well-defined total length. *Infinite* variation means it does not.
Both occur among Lévy processes. A Lévy process with $$\kappa \ge 1$$ and positive jumps is
a legitimate process of infinite variation, but it is not monotone. A **subordinator**,
the non-decreasing Lévy process of L5.2, has paths that are monotone and therefore of
finite variation on every compact interval (the total variation over $$[0,t]$$ is just
$$X_t - X_0$$). So finite variation is a *necessary* property of a subordinator and not a
property of Lévy processes in general: the two statements must not be conflated.

---

