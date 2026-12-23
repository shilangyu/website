import Cpp from './assets/c++_logo.svg';
import C from './assets/c_logo.svg';
import Csharp from './assets/csharp_logo.svg';
import Dart from './assets/dart_logo.svg';
import Golang from './assets/golang_logo.svg';
import Julia from './assets/julia_logo.svg';
import JuliaDark from './assets/julia_logo_dark.svg';
import Koka from './assets/koka_logo.png';
import Lean from './assets/lean_logo.svg';
import LeanDark from './assets/lean_logo_dark.svg';
import Nim from './assets/nim_logo.svg';
import Python from './assets/python_logo.svg';
import Rust from './assets/rust_logo.svg';
import RustDark from './assets/rust_logo_dark.svg';
import Scala from './assets/scala_logo.svg';
import Swift from './assets/swift_logo.svg';
import Typescript from './assets/typescript_logo.svg';
import Zig from './assets/zig_logo.svg';

export const languageIcons: Record<string, { icon: string; iconDark?: string }> = {
  rust: { icon: Rust, iconDark: RustDark },
  golang: { icon: Golang },
  julia: { icon: Julia, iconDark: JuliaDark },
  dart: { icon: Dart },
  typescript: { icon: Typescript },
  python: { icon: Python },
  lean: { icon: Lean, iconDark: LeanDark },
  koka: { icon: Koka },
  scala: { icon: Scala },
  c: { icon: C },
  cpp: { icon: Cpp },
  nim: { icon: Nim },
  csharp: { icon: Csharp },
  zig: { icon: Zig },
  swift: { icon: Swift },
} as const;
