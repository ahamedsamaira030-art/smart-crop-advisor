import Input from "./Input";
import Button from "./Button";

interface InputFormProps {
    buttonText?: string,
    getRecommendations?: (soilData: {
        N: number;
        P: number;
        K: number;
        temperature: number;
        humidity: number;
        ph: number;
        rainfall: number;
    }) => Promise<any>
}

export default function InputForm({ getRecommendations, buttonText }: InputFormProps) {
    const handleFormSubmit = (e: any) => {
        e.preventDefault()

        const rawData = new FormData(e.currentTarget)
        const formSoilData = {
            N: Number(rawData.get("N")),
            P: Number(rawData.get("P")),
            K: Number(rawData.get("K")),
            temperature: Number(rawData.get("temperature")),
            humidity: Number(rawData.get("humidity")),
            ph: Number(rawData.get("ph")),
            rainfall: Number(rawData.get("rainfall")),
        }

        return getRecommendations?.(formSoilData) ?? null
    }

    return (
        <form id="soil-input-form" onSubmit={handleFormSubmit} className="grid grid-cols-4 items-center gap-1 px-[25vw]">
            <Input inputType="number" name="N" placeholderValue={"N"} />
            <Input inputType="number" name="P" placeholderValue={"P"} />
            <Input inputType="number" name="K" placeholderValue={"K"} />
            <Input inputType="number" name="temperature" placeholderValue={"Temperature"} />
            <Input inputType="number" name="humidity" placeholderValue={"Humidity"} />
            <Input inputType="number" name="ph" placeholderValue={"ph Value"} />
            <Input inputType="number" name="rainfall" placeholderValue={"Rainfall"} />
            <Button buttonType="submit" text={buttonText} />
        </form>
    );
}
