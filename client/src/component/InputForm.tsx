import Input from "./Input";
import Button from "./Button";

export default function InputForm() {
    return (
        <div id="soil-input-form" className="grid grid-cols-4 items-center gap-1 px-[25vw]">
            <Input inputType="number" placeholderValue={"N"} />
            <Input inputType="number" placeholderValue={"P"} />
            <Input inputType="number" placeholderValue={"K"} />
            <Input inputType="number" placeholderValue={"Temperature"} />
            <Input inputType="number" placeholderValue={"Humidity"} />
            <Input inputType="number" placeholderValue={"ph Value"} />
            <Input inputType="number" placeholderValue={"Rainfall"} />
            <Button text="Submit" onClickHandles={() => {}} />
        </div>
    );
}
