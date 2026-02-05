# tai-gen

A CLI tool for generating images using Together AI models.

## Installation

Install the CLI globally:
```bash
npm install -g .
```

## Setup

Set your Together AI API key:
```bash
export TOGETHER_API_KEY=your_api_key_here
```

Or add it to your shell configuration (`~/.bashrc`, `~/.zshrc`, etc.):
```bash
echo 'export TOGETHER_API_KEY=your_api_key_here' >> ~/.bashrc
source ~/.bashrc
```

## Usage

### Basic Usage
```bash
tai-gen -p "Cats eating popcorn"
```

### Custom Output Directory
```bash
tai-gen -p "Mountain landscape" -o ~/Downloads
```

### Different Model
```bash
tai-gen -p "Abstract art" -m "stabilityai/stable-diffusion-xl-base-1.0"
```

### All Options
```bash
tai-gen -p "Space exploration" \
  -m "google/flash-image-2.5" \
  -o ./output \
  -f png \
  -n space_art \
  -c 2
```

### Multiple Images
```bash
tai-gen -p "Sunset beach" -c 3
```

### Custom Filename and Format
```bash
tai-gen -p "City at night" -n my_image -f jpg
```

## Options

| Option | Alias | Description | Default |
|--------|-------|-------------|---------|
| `--prompt` | `-p` | Text prompt for image generation (required) | - |
| `--model` | `-m` | Together AI model to use | `google/flash-image-2.5` |
| `--output` | `-o` | Output directory | Current directory |
| `--format` | `-f` | Image format (`png` or `jpg`) | `png` |
| `--name` | `-n` | Custom filename (without extension) | `generated_<timestamp>` |
| `--count` | `-c` | Number of images to generate (1-10) | `1` |
| `--api-key` | - | Together AI API key (use env var instead) | - |
| `--version` | `-V` | Show version number | - |
| `--help` | `-h` | Show help | - |

## Examples

### Generate a single image with default settings
```bash
tai-gen -p "A serene mountain landscape at sunset"
```

### Generate 5 images and save to a specific folder
```bash
tai-gen -p "Cyberpunk city street" -c 5 -o ~/Images/cyberpunk
```

### Use a specific model with custom filename
```bash
tai-gen -p "Retro 80s synthwave style" \
  -m "google/flash-image-2.5" \
  -n synthwave_art
```

### Generate JPG format images
```bash
tai-gen -p "Beautiful flowers in a garden" -f jpg
```

## Development

### Build
```bash
npm run build
```

### Test locally (before global install)
```bash
npm run build
node dist/index.js -p "test prompt"
```

## Requirements

- Node.js v16 or higher
- Together AI API key
- npm account (for global installation)

## Error Troubleshooting

### API Key Not Found
```
❌ Error: Together AI API key not found
```
Set the environment variable:
```bash
export TOGETHER_API_KEY=your_api_key_here
```

### Model Not Found
Verify the model name is correct. Check Together AI documentation for available models.

### Output Directory Does Not Exist
Ensure the output directory exists before running the command.

### Insufficient Credits
Check your Together AI account balance and upgrade if needed.

## License

ISC
