import OpenAI from "openai" //importo pacchetti di generazione con Node
//
const openai = new OpenAI(); //isanzio oggetto per generare

const prompt = "A wolf barking against a sheep." //celgo il prompt (inglese)

const result = await openai.images.generate({
    model: "gpt-image-1", //seleziono modello
    prompt,
});
result.save("file.png")

/*
// Save the image to a file
const image_base64 = result.data[0].b64_json;
const image_bytes = Buffer.from(image_base64, "base64");
fs.writeFileSync("otter.png", image_bytes);
*/