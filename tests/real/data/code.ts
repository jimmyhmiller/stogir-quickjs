interface Shape0<T> { id: number; name?: string; data: T[] }
export enum Kind0 { A = 0, B, C = "c" as any }
export abstract class Base0<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 0) { Base0.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s0: Shape0<string> = { id: 0, data: ["a", "b"] }; export const n0 = s0?.name ?? "none";
interface Shape1<T> { id: number; name?: string; data: T[] }
export enum Kind1 { A = 1, B, C = "c" as any }
export abstract class Base1<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 1) { Base1.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s1: Shape1<string> = { id: 1, data: ["a", "b"] }; export const n1 = s1?.name ?? "none";
interface Shape2<T> { id: number; name?: string; data: T[] }
export enum Kind2 { A = 2, B, C = "c" as any }
export abstract class Base2<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 2) { Base2.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s2: Shape2<string> = { id: 2, data: ["a", "b"] }; export const n2 = s2?.name ?? "none";
interface Shape3<T> { id: number; name?: string; data: T[] }
export enum Kind3 { A = 3, B, C = "c" as any }
export abstract class Base3<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 3) { Base3.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s3: Shape3<string> = { id: 3, data: ["a", "b"] }; export const n3 = s3?.name ?? "none";
interface Shape4<T> { id: number; name?: string; data: T[] }
export enum Kind4 { A = 4, B, C = "c" as any }
export abstract class Base4<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 4) { Base4.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s4: Shape4<string> = { id: 4, data: ["a", "b"] }; export const n4 = s4?.name ?? "none";
interface Shape5<T> { id: number; name?: string; data: T[] }
export enum Kind5 { A = 5, B, C = "c" as any }
export abstract class Base5<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 5) { Base5.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s5: Shape5<string> = { id: 5, data: ["a", "b"] }; export const n5 = s5?.name ?? "none";
interface Shape6<T> { id: number; name?: string; data: T[] }
export enum Kind6 { A = 6, B, C = "c" as any }
export abstract class Base6<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 6) { Base6.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s6: Shape6<string> = { id: 6, data: ["a", "b"] }; export const n6 = s6?.name ?? "none";
interface Shape7<T> { id: number; name?: string; data: T[] }
export enum Kind7 { A = 7, B, C = "c" as any }
export abstract class Base7<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 7) { Base7.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s7: Shape7<string> = { id: 7, data: ["a", "b"] }; export const n7 = s7?.name ?? "none";
interface Shape8<T> { id: number; name?: string; data: T[] }
export enum Kind8 { A = 8, B, C = "c" as any }
export abstract class Base8<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 8) { Base8.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s8: Shape8<string> = { id: 8, data: ["a", "b"] }; export const n8 = s8?.name ?? "none";
interface Shape9<T> { id: number; name?: string; data: T[] }
export enum Kind9 { A = 9, B, C = "c" as any }
export abstract class Base9<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 9) { Base9.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s9: Shape9<string> = { id: 9, data: ["a", "b"] }; export const n9 = s9?.name ?? "none";
interface Shape10<T> { id: number; name?: string; data: T[] }
export enum Kind10 { A = 10, B, C = "c" as any }
export abstract class Base10<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 10) { Base10.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s10: Shape10<string> = { id: 10, data: ["a", "b"] }; export const n10 = s10?.name ?? "none";
interface Shape11<T> { id: number; name?: string; data: T[] }
export enum Kind11 { A = 11, B, C = "c" as any }
export abstract class Base11<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 11) { Base11.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s11: Shape11<string> = { id: 11, data: ["a", "b"] }; export const n11 = s11?.name ?? "none";
interface Shape12<T> { id: number; name?: string; data: T[] }
export enum Kind12 { A = 12, B, C = "c" as any }
export abstract class Base12<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 12) { Base12.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s12: Shape12<string> = { id: 12, data: ["a", "b"] }; export const n12 = s12?.name ?? "none";
interface Shape13<T> { id: number; name?: string; data: T[] }
export enum Kind13 { A = 13, B, C = "c" as any }
export abstract class Base13<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 13) { Base13.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s13: Shape13<string> = { id: 13, data: ["a", "b"] }; export const n13 = s13?.name ?? "none";
interface Shape14<T> { id: number; name?: string; data: T[] }
export enum Kind14 { A = 14, B, C = "c" as any }
export abstract class Base14<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 14) { Base14.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s14: Shape14<string> = { id: 14, data: ["a", "b"] }; export const n14 = s14?.name ?? "none";
interface Shape15<T> { id: number; name?: string; data: T[] }
export enum Kind15 { A = 15, B, C = "c" as any }
export abstract class Base15<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 15) { Base15.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s15: Shape15<string> = { id: 15, data: ["a", "b"] }; export const n15 = s15?.name ?? "none";
interface Shape16<T> { id: number; name?: string; data: T[] }
export enum Kind16 { A = 16, B, C = "c" as any }
export abstract class Base16<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 16) { Base16.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s16: Shape16<string> = { id: 16, data: ["a", "b"] }; export const n16 = s16?.name ?? "none";
interface Shape17<T> { id: number; name?: string; data: T[] }
export enum Kind17 { A = 17, B, C = "c" as any }
export abstract class Base17<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 17) { Base17.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s17: Shape17<string> = { id: 17, data: ["a", "b"] }; export const n17 = s17?.name ?? "none";
interface Shape18<T> { id: number; name?: string; data: T[] }
export enum Kind18 { A = 18, B, C = "c" as any }
export abstract class Base18<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 18) { Base18.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s18: Shape18<string> = { id: 18, data: ["a", "b"] }; export const n18 = s18?.name ?? "none";
interface Shape19<T> { id: number; name?: string; data: T[] }
export enum Kind19 { A = 19, B, C = "c" as any }
export abstract class Base19<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 19) { Base19.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s19: Shape19<string> = { id: 19, data: ["a", "b"] }; export const n19 = s19?.name ?? "none";
interface Shape20<T> { id: number; name?: string; data: T[] }
export enum Kind20 { A = 20, B, C = "c" as any }
export abstract class Base20<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 20) { Base20.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s20: Shape20<string> = { id: 20, data: ["a", "b"] }; export const n20 = s20?.name ?? "none";
interface Shape21<T> { id: number; name?: string; data: T[] }
export enum Kind21 { A = 21, B, C = "c" as any }
export abstract class Base21<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 21) { Base21.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s21: Shape21<string> = { id: 21, data: ["a", "b"] }; export const n21 = s21?.name ?? "none";
interface Shape22<T> { id: number; name?: string; data: T[] }
export enum Kind22 { A = 22, B, C = "c" as any }
export abstract class Base22<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 22) { Base22.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s22: Shape22<string> = { id: 22, data: ["a", "b"] }; export const n22 = s22?.name ?? "none";
interface Shape23<T> { id: number; name?: string; data: T[] }
export enum Kind23 { A = 23, B, C = "c" as any }
export abstract class Base23<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 23) { Base23.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s23: Shape23<string> = { id: 23, data: ["a", "b"] }; export const n23 = s23?.name ?? "none";
interface Shape24<T> { id: number; name?: string; data: T[] }
export enum Kind24 { A = 24, B, C = "c" as any }
export abstract class Base24<T extends object> implements Iterable<T> {
  private readonly items: T[] = []; static count: number = 0;
  constructor(public name: string, protected size = 24) { Base24.count++; }
  add(...xs: T[]): this { this.items.push(...xs); return this; }
  *[Symbol.iterator](): Iterator<T> { for (const x of this.items) yield x as T; }
  async find(p: (x: T) => boolean): Promise<T | undefined> { for await (const x of this) if (p(x)) return x; return undefined!; }
  abstract area(): number;
}
const s24: Shape24<string> = { id: 24, data: ["a", "b"] }; export const n24 = s24?.name ?? "none";
