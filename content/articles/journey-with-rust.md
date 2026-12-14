---
title: My Journey with Rust
description: From hello world to building WAIFu — learning a systems language by shipping something real.
date: 2026-12-06
category: reflection
tags:
  - rust
  - tauri
  - learning
projects:
  - waifu
knowledge:
  - rust
  - tauri
  - ownership
---

## Why Rust

I wanted to learn systems programming without abandoning the web craft I already know. Rust sits in that gap: memory safety without a garbage collector, and a toolchain that feels modern.

Tutorials alone weren't enough. The real teacher is a project that refuses to stay small.

## Building WAIFu

[WAIFu](/workshop/waifu) is a multi-AI desktop chat app. The UI is Vue 3 and TypeScript. The shell is Tauri, which means Rust is not optional — it owns the filesystem, the window, and the bridge between the two worlds.

That pressure is useful. Ownership and borrowing stop being textbook ideas the moment the compiler refuses a message you thought was fine.

## What stuck

A few lessons keep coming back:

- The borrow checker is less of an enemy once you design data ownership up front.
- Desktop apps force you to think about local-first state, not just another API call.
- Learning Rust through Tauri keeps Vue skills in play instead of throwing them away.

The journey is unfinished. WAIFu is still in progress, and so is the Rust muscle behind it.
