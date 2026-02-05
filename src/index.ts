#!/usr/bin/env node

const { Command } = require("commander");
const fs = require("fs");
const path = require("path");
const Together = require("together-ai").default;

const program = new Command();

program
  .version("1.0.0")
  .description("CLI tool for generating images using Together AI")
  .option("-p, --prompt <value>", "Text prompt for image generation (required)")
  .option("-m, --model <value>", "Together AI model to use (default: google/flash-image-2.5)")
  .option("-o, --output <value>", "Output directory (default: current directory)")
  .option("-f, --format <value>", "Image format: png or jpg (default: png)")
  .option("-n, --name <value>", "Custom filename without extension")
  .option("-c, --count <value>", "Number of images to generate (default: 1)")
  .option("--api-key <value>", "Together AI API key (not recommended, use environment variable)")
  .parse(process.argv);

const options = program.opts();

if (!process.argv.slice(2).length) {
  program.outputHelp();
  process.exit(0);
}

const apiKey = options.apiKey || process.env.TOGETHER_API_KEY;

if (!apiKey) {
  console.error("❌ Error: Together AI API key not found");
  console.error("\nPlease set the TOGETHER_API_KEY environment variable:");
  console.error("  export TOGETHER_API_KEY=your_api_key_here");
  console.error("\nOr use the --api-key flag:");
  console.error("  tai-gen -p 'prompt' --api-key your_key_here");
  process.exit(1);
}

if (!options.prompt) {
  console.error("❌ Error: --prompt or -p is required");
  console.error("\nExample usage:");
  console.error("  tai-gen -p 'Cats eating popcorn'");
  console.error("  tai-gen -p 'Mountain landscape' -o ~/Downloads");
  process.exit(1);
}

const format = options.format || "png";
const count = parseInt(options.count) || 1;
const model = options.model || "google/flash-image-2.5";
const outputDir = options.output || process.cwd();

if (!["png", "jpg"].includes(format)) {
  console.error("❌ Error: --format must be either 'png' or 'jpg'");
  process.exit(1);
}

if (count < 1 || count > 10) {
  console.error("❌ Error: --count must be between 1 and 10");
  process.exit(1);
}

if (!fs.existsSync(outputDir)) {
  console.error(`❌ Error: Output directory '${outputDir}' does not exist`);
  process.exit(1);
}

async function saveImage(base64Data: string, filepath: string) {
  const buffer = Buffer.from(base64Data, "base64");
  fs.writeFileSync(filepath, buffer);
}

function generateFilename(baseName: string | undefined, index: number, format: string): string {
  const timestamp = Date.now();
  if (baseName) {
    return count > 1 ? `${baseName}_${index.toString().padStart(3, '0')}.${format}` : `${baseName}.${format}`;
  }
  return `generated_${index.toString().padStart(3, '0')}_${timestamp}.${format}`;
}

async function generateImages() {
  try {
    console.log(`🎨 Generating ${count} image${count > 1 ? 's' : ''}...`);
    console.log(`📝 Prompt: "${options.prompt}"`);
    console.log(`🤖 Model: ${model}`);
    console.log(`📁 Output: ${outputDir}\n`);

    const together = new Together({ apiKey });
    const response = await together.images.generate({
      model: model,
      prompt: options.prompt,
      n: count,
      response_format: "base64",
      output_format: format === "jpg" ? "jpeg" : "png"
    });

    const images = response.data;
    console.log(`✅ Successfully generated ${images.length} image${images.length > 1 ? 's' : ''}!\n`);

    for (let i = 0; i < images.length; i++) {
      const filename = generateFilename(options.name, i + 1, format);
      const filepath = path.join(outputDir, filename);
      
      await saveImage(images[i].b64_json, filepath);
      console.log(`💾 Saved: ${filepath}`);
    }

    console.log(`\n🎉 Done! ${images.length} image${images.length > 1 ? 's' : ''} saved to ${outputDir}`);
  } catch (error: any) {
    console.error("\n❌ Error generating images:");
    
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Message: ${error.response.data?.error?.message || error.message}`);
    } else if (error.message) {
      console.error(`   ${error.message}`);
    } else {
      console.error("   An unknown error occurred");
    }
    
    console.error("\nPlease check:");
    console.error("  - Your API key is valid");
    console.error("  - The model name is correct");
    console.error("  - You have sufficient API credits");
    console.error("  - Your network connection is stable");
    
    process.exit(1);
  }
}

generateImages();
