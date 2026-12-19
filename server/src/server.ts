import express, { raw } from "express";
import cors from "cors";
import * as ort from "onnxruntime-node";
import path from "path";
import fs from "fs";

const PORT = process.env.PORT || 3000
const _dirname = import.meta.dirname

const app = express()
app.use(cors())
app.use(express.json())

const crop_recommendation_model_path = path.join(_dirname, "../model", "crop_recommendation.onnx")
const crop_recommendation_classes_path = path.join(_dirname, "../model/class", "crop_recommendation.json")

const crop_recommendation_session = await ort.InferenceSession.create(crop_recommendation_model_path)
const crop_recommendation_classes = JSON.parse(fs.readFileSync(crop_recommendation_classes_path, "utf-8"))

app.post("/recommend", async (req, res) => {
    console.log("request received")
    
    const input = req.body

    try {
        const { N, P, K, temperature, humidity, ph, rainfall } = input
    
        const inputArray = Float32Array.from([
            Number(N),
            Number(P),
            Number(K),
            Number(temperature),
            Number(humidity),
            Number(ph),
            Number(rainfall),
        ]);

        const tensor = new ort.Tensor("float32", inputArray, [1, 7])
        const result = await crop_recommendation_session.run({ float_input: tensor })

        console.log(result)

        const probability = Array.from(result.probabilities?.data as Float32Array)

        const recommendations = probability.map((prob, i) => ({
            crop: crop_recommendation_classes[i],
            confidence: Number((prob *100).toFixed(2))
        })).sort((a, b) => b.confidence - a.confidence)
        // .slice(0, 3)

        res.json({result: recommendations})
    } catch (error) {
        console.error(`session error: ${error}`)
    }
})

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`)
})