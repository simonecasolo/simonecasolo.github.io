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

| # | Session | |
|---|---|---|
| 1 | [The Fouling Resistance: what it is, and what it is not]({{ '/notes/fouling/l1/' | relative_url }}) | available |
| 2 | [Mechanisms and Stages]({{ '/notes/fouling/l2/' | relative_url }}) | available |
| 3 | [Deposition–Removal Models: Kern–Seaton and Ebert–Panchal]({{ '/notes/fouling/l3/' | relative_url }}) | available |
| 4 | Fitting, and Why It Is Hard | in preparation |
| 5 | Probabilistic Preliminaries and the Lévy Formalism | in preparation |
| 6 | Stochastic Fouling, and What to Do About It | in preparation |

Session 1 defines $R_f$ and shows that it enters exchanger performance only
through the dimensionless group $\mathrm{Bi}_f = U_{\rm clean}R_f$. The same
$\mathrm{Bi}_f$ costs 12.9% of duty in an exchanger designed with
$\mathrm{NTU} = 1$ and 0.6% in one designed with $\mathrm{NTU} = 6$, so
fouling is least visible precisely where the surface margin is most generous.
A TEMA fouling factor turns out to be a design-stage fouling Biot number, from
which a familiar industry rule about plate exchangers follows in a single line.

Session 2 takes up the mechanisms that put material on the surface. Session 3
derives the two model families that have dominated the subject — Kern and
Seaton, whose removal term is proportional to the deposit and therefore
produces an asymptote, and Ebert and Panchal, whose removal term depends on the
flow alone and therefore produces a threshold. Session 4 then shows how badly
determined those models are when fitted to real records. Sessions 5 and 6 build
the stochastic description — fouling as an additive jump process — and recover
the classical deposition laws as first-moment identities of it.

## A note on the worked example

A single industrial record runs through the series, called **Unit A**: a
liquid-liquid process heater, de-identified. Only dimensionless quantities of
Unit A appear in these notes — no duties, no coefficients, no areas, no dates
and no absolute temperatures. Where a result depends on a quantity the record
cannot supply, it is bracketed and the bracket reported rather than filled in.

Unit A is also an honest example rather than a flattering one. Its fouling
resistance is referenced to a design service value and not to measured clean
metal, almost half of what the record shows was already present at the first
sample, and its capacity ratio is inferred under an assumption the instruments
cannot check. Session 1 §3 works through what each of those costs.
