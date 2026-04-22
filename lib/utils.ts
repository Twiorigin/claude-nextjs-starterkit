<<<<<<< HEAD
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
=======
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
>>>>>>> f291810 (components.json 파일 추가 및 패키지 의존성 업데이트: class-variance-authority, clsx, lucide-react, tailwind-merge, tw-animate-css 추가, globals.css 파일에서 CSS 변수 및 스타일 수정, utils.ts 파일 추가로 클래스 병합 기능 구현.)

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
