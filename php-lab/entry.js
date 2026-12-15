import { PHP, loadPHPRuntime } from '@php-wasm/universal';
import * as loader from './node_modules/@php-wasm/web-8-3/asyncify/php_8_3.js';
globalThis.PHPWasm = { PHP: PHP, loadPHPRuntime: loadPHPRuntime, loader: loader };
