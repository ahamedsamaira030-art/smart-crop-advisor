interface InputProps {
    inputType?: string;
    placeholderValue?: number | string;
}

export default function Input({ inputType, placeholderValue }: InputProps) {
    return (
        <div className="input-container">
            <input
                type={inputType === "number" ? "number" : "text"}
                className="relative  bg-gray-50 ring-0 outline-none border border-neutral-500 text-neutral-900 placeholder-violet-700 text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2.5 checked:bg-emerald-500"
                placeholder={
                    placeholderValue !== undefined
                        ? String(placeholderValue)
                        : ""
                }
            />
        </div>
    );
}
