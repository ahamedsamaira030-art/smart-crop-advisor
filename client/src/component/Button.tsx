import type { MouseEventHandler } from "react";

interface ButtonProps {
    text?: string
    onClickHandles?: MouseEventHandler<HTMLButtonElement>
}

export default function Button({ text, onClickHandles }: ButtonProps) {
    return (
        <button onClick={onClickHandles ?? (() => {})} className="w-full cursor-pointer items-center justify-center rounded-xl border-[1.58px] border-zinc-600 bg-zinc-950 px-5 py-3 font-medium text-slate-200 shadow-md transition-all duration-300 hover:[transform:translateY(-.335rem)] hover:shadow-xl">
            {text ?? 'null'}
        </button>
    );
}
