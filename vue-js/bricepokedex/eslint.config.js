import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier/flat'

export default defineConfigWithVueTs(
  globalIgnores(['dist/**', 'coverage/**']),
  vue.configs['flat/essential'],
  vueTsConfigs.recommended,
  prettier,
)
