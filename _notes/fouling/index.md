---
layout: lecture
title: Heat Exchanger Fouling
description: A six-session graduate series, from the fouling resistance to stochastic fouling models.
permalink: /notes/fouling/
series_index: true
order: 0
published: true
---

Fouling is the accumulation of unwanted material on a heat transfer surface. It
is unusual among engineering problems in being simultaneously ubiquitous,
expensive, and poorly predicted: more than nine exchangers in ten carry some
deposit, the cost to industrialised economies is routinely put at a fraction of
a percent of GDP, and the design allowances in common use date in substance
from the 1940s.

These notes are a six-session graduate course on the subject. They take one
thread from beginning to end — what the fouling resistance $R_f$ actually is,
what can and cannot be inferred from it, and what replaces it once the
randomness of deposition is taken seriously.

## The sessions

| # | Session | Status |
|---|---|---|
| 1.1 | [Fouling Resistance and Heat-Exchanger Performance]({{ '/notes/fouling/l1/' | relative_url }}) | available |
| 1.2 | [What the Fouling Resistance Can and Cannot Tell Us]({{ '/notes/fouling/l1-2/' | relative_url }}) | available |
| 2.1 | [Fouling Mechanisms and the Physics of Deposition]({{ '/notes/fouling/l2/' | relative_url }}) | available |
| 2.2 | [Induction, Ageing and Mechanistic Ambiguity]({{ '/notes/fouling/l2-2/' | relative_url }}) | available |
| 3.1 | [Deposition–Removal Balances and Classical Fouling Laws]({{ '/notes/fouling/l3/' | relative_url }}) | available |
| 3.2 | [Threshold Fouling Models and Operating-Condition Dependence]({{ '/notes/fouling/l3-2/' | relative_url }}) | available |
| 4 | [Fitting, and Why It Is Hard]({{ '/notes/fouling/l4/' | relative_url }}) | available |
| 5 | [Probabilistic Preliminaries and the Lévy Formalism]({{ '/notes/fouling/l5/' | relative_url }}) | available |
| 6 | [Stochastic Fouling, and What to Do About It]({{ '/notes/fouling/l6/' | relative_url }}) | available |

<br>

Session 1 is in two parts. L1.1 is the forward problem: it defines $$R_f$$ and
shows that it enters exchanger performance only through the dimensionless group
$$\mathrm{Bi}_f = U_{\rm clean}R_f$$. The same $$\mathrm{Bi}_f$$ costs 12.9% of duty
in an exchanger designed with $$\mathrm{NTU} = 1$$ and 0.6% in one designed with
$$\mathrm{NTU} = 6$$, so fouling is least visible precisely where the surface
margin is most generous. A TEMA fouling factor turns out to be a design-stage
fouling Biot number, from which a familiar industry rule about plate exchangers
follows in a single line. L1.2 is the inverse problem: what the fouling
resistance, reconstructed from plant measurements, can and cannot say about the
deposit, once the reference state, ageing and the hydraulic record are taken
into account.

Session 2 is also in two parts. L2.1 takes up the mechanisms that put material on
the surface and the physics that controls their rates; L2.2 takes up induction,
ageing and why different mechanisms can produce similar resistance curves.
Session 3 is in two parts. L3.1 derives the classical deposition–removal
balance of Kern and Seaton, whose removal term is proportional to the deposit
and therefore produces an asymptote; L3.2 takes the Ebert–Panchal family, whose
removal or suppression term depends on the flow alone and therefore produces a
threshold. Session 4 then shows how badly
determined those models are when fitted to real records. Sessions 5 and 6 build
the stochastic description — fouling as an additive jump process — and recover
the classical deposition laws as first-moment identities of it.
