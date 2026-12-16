import InputForm from "../component/SoilInputForm"

interface SoilInputPageProps {
    baseLink?: string
}

export default function SoilInputPage({ baseLink }: SoilInputPageProps) {
    const query = "recommend"
    const fetchRecommendations = async (soilData: {
        N: number;
        P: number;
        K: number;
        temperature: number;
        humidity: number;
        ph: number;
        rainfall: number;
    }) => {
        try {
            const result = await fetch(`${baseLink ?? "http://localhost:3000"}/${query}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(soilData)
            })

            const data = await result.json()
            
            if (!result.ok)
                throw new Error(data.error ?? `recommendation request failed (${result.status})`)
            
            console.log(data)
            return data
        } catch (error) {
            console.error(`request error: ${error}`)
        }
    }

    return (
        <div id="soil-input-page" className="flex flex-col flex-1 w-full justify-center bg-blue-400/50">
            <InputForm getRecommendations={fetchRecommendations} buttonText="Submit"/>
        </div>
    )
}
