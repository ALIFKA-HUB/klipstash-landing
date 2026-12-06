import { Config } from '@remotion/cli/config'

/**
 * Remotion 4 CLI & Studio configuration for KlipStash 1080p60 HD renders.
 * Uses lossless PNG frame captures for crisp Studio Reading 1px hairlines and text.
 */
Config.setVideoImageFormat('png')
Config.setOverwriteOutput(true)
