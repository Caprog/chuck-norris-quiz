import ffmpeg from 'fluent-ffmpeg'
import ffmpegStatic from 'ffmpeg-static'
import fs from 'fs'
import path from 'path'

ffmpeg.setFfmpegPath(ffmpegStatic)

const SFX_SRC = 'src/public/assets/sfx/mp3'
const SFX_DEST = 'src/public/assets/sfx'
const CONSTANTS_FILE = 'src/public/src/sfx.constants.js'

// 1. Convert MP3 to OGG
const convert = async () => {
  if (!fs.existsSync(SFX_SRC)) return
  const files = fs.readdirSync(SFX_SRC).filter(f => f.endsWith('.mp3'))

  for (const file of files) {
    const input = path.join(SFX_SRC, file)
    const output = path.join(SFX_DEST, file.replace('.mp3', '.ogg'))
    
    await new Promise((resolve, reject) => {
      ffmpeg(input)
        .toFormat('ogg')
        .audioFilters('silenceremove=start_periods=1:start_threshold=-60dB:stop_periods=1:stop_threshold=-60dB:stop_duration=0.1')
        .outputOptions('-y')
        .on('error', reject)
        .on('end', resolve)
        .save(output)
    })
    console.log(`Converted: ${file} -> ${path.basename(output)}`)
  }
}

// 2. Generate constants
const generateConstants = () => {
  const oggFiles = fs.readdirSync(SFX_DEST).filter(f => f.endsWith('.ogg'))
  const constants = oggFiles.map(file => {
    const name = file.split('.')[0]
    return `  ${name}: './assets/sfx/${file}'`
  }).join(',\n')

  const content = `// Auto-generated SFX constants\nexport const SFX = {\n${constants}\n}\n`
  fs.writeFileSync(CONSTANTS_FILE, content)
  console.log(`Generated: ${CONSTANTS_FILE}`)
}

const run = async () => {
  if (!fs.existsSync(SFX_DEST)) {
    fs.mkdirSync(SFX_DEST, { recursive: true })
  }
  await convert()
  generateConstants()
}

run().catch(console.error)
