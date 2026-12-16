import express from "express";
const PORT = process.env.PORT || 3000;
const app = express();
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map