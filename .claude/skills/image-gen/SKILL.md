---
name: image-gen
description: Generate images using Together AI via the tai-gen CLI. Use when the user wants to create images from text prompts, generate multiple images, or customize image generation parameters like model, format, output directory, or filename. Triggers on requests like "generate an image", "create a picture", "make an image of", "tai-gen", or any image generation task.
---

# Image Generation with tai-gen

Generate images using Together AI models through the tai-gen CLI tool.

## Prerequisites

- tai-gen CLI must be installed (`npm install -g tai-gen` or local install)
- `TOGETHER_API_KEY` environment variable must be set

## Basic Usage

Generate an image with a text prompt:

```bash
tai-gen -p "A serene mountain landscape at sunset"
```

## Common Options

| Option | Flag | Description | Default |
|--------|------|-------------|---------|
| Prompt | `-p` | Text description of the image (required) | - |
| Model | `-m` | Together AI model to use | `Qwen/Qwen-Image` |
| Output | `-o` | Output directory | Current directory |
| Format | `-f` | Image format: `png` or `jpg` | `png` |
| Name | `-n` | Custom filename (no extension) | `generated_<timestamp>` |
| Count | `-c` | Number of images (1-10) | `1` |

## Examples

### Generate multiple images
```bash
tai-gen -p "Cyberpunk city street" -c 5
```

### Use a specific model
```bash
tai-gen -p "Abstract art" -m "stabilityai/stable-diffusion-xl-base-1.0"
```

### Custom output directory and filename
```bash
tai-gen -p "Space exploration" -o ./images -n space_art
```

### JPG format
```bash
tai-gen -p "Beautiful flowers" -f jpg
```

## Available Models

Common Together AI image models:
- `Qwen/Qwen-Image` (default)
- `stabilityai/stable-diffusion-xl-base-1.0`
- `runwayml/stable-diffusion-v1-5`
- `prompthero/openjourney`

## Error Handling

If API key errors occur, instruct user to set:
```bash
export TOGETHER_API_KEY=your_api_key_here
```

If the output directory doesn't exist, create it first or use an existing directory.
