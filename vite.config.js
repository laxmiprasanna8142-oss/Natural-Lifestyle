var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
function splitSentences(text) {
    var normalized = text.replace(/\s+/g, ' ').trim();
    if (!normalized)
        return [];
    var parts = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
    return parts ? parts.map(function (s) { return s.trim(); }).filter(Boolean) : [normalized];
}
function mapAlignmentToSentences(text, alignment) {
    var _a, _b, _c;
    var sentences = splitSentences(text);
    if (!((_a = alignment === null || alignment === void 0 ? void 0 : alignment.characters) === null || _a === void 0 ? void 0 : _a.length) || sentences.length === 0)
        return [];
    var joined = alignment.characters.join('');
    var timings = [];
    var cursor = 0;
    for (var _i = 0, sentences_1 = sentences; _i < sentences_1.length; _i++) {
        var sentence = sentences_1[_i];
        var idx = joined.indexOf(sentence, cursor);
        if (idx === -1)
            continue;
        var endIdx = Math.min(alignment.characters.length - 1, idx + sentence.length - 1);
        var startSec = (_b = alignment.character_start_times_seconds[idx]) !== null && _b !== void 0 ? _b : 0;
        var endSec = (_c = alignment.character_end_times_seconds[endIdx]) !== null && _c !== void 0 ? _c : startSec + 1;
        timings.push({ sentence: sentence, startSec: startSec, endSec: endSec });
        cursor = endIdx + 1;
    }
    return timings;
}
function localElevenLabsMiddleware() {
    return {
        name: 'natural-lifestyle-local-tts-api',
        configureServer: function (server) {
            var _this = this;
            server.middlewares.use('/videos', function (req, res, next) {
                if (req.method !== 'GET' && req.method !== 'HEAD') {
                    next();
                    return;
                }
                var rawPath = (req.url || '').split('?')[0];
                var safeName = path.basename(decodeURIComponent(rawPath.replace(/^\/+/, '')));
                var videosDir = path.resolve(process.cwd(), 'public', 'videos');
                var videoFile = path.resolve(videosDir, safeName);
                if (!safeName ||
                    !videoFile.startsWith(videosDir + path.sep) ||
                    !fs.existsSync(videoFile) ||
                    !fs.statSync(videoFile).isFile()) {
                    next();
                    return;
                }
                var total = fs.statSync(videoFile).size;
                var range = req.headers.range;
                res.setHeader('Content-Type', 'video/mp4');
                res.setHeader('Accept-Ranges', 'bytes');
                if (range) {
                    var parts = range.replace(/bytes=/, '').split('-');
                    var start = Number.parseInt(parts[0] || '0', 10);
                    var end = parts[1] ? Number.parseInt(parts[1], 10) : total - 1;
                    var safeEnd = Math.min(Number.isNaN(end) ? total - 1 : end, total - 1);
                    if (Number.isNaN(start) || start < 0 || start >= total || start > safeEnd) {
                        res.statusCode = 416;
                        res.setHeader('Content-Range', "bytes */".concat(total));
                        res.end();
                        return;
                    }
                    res.statusCode = 206;
                    res.setHeader('Content-Range', "bytes ".concat(start, "-").concat(safeEnd, "/").concat(total));
                    res.setHeader('Content-Length', String(safeEnd - start + 1));
                    if (req.method === 'HEAD') {
                        res.end();
                        return;
                    }
                    fs.createReadStream(videoFile, { start: start, end: safeEnd }).pipe(res);
                    return;
                }
                res.statusCode = 200;
                res.setHeader('Content-Length', String(total));
                if (req.method === 'HEAD') {
                    res.end();
                    return;
                }
                fs.createReadStream(videoFile).pipe(res);
            });
            server.middlewares.use('/api', function (req, res, next) { return __awaiter(_this, void 0, void 0, function () {
                var env, elevenLabsKey, hfCredentials, geminiApiKey, urlPath, rawBody, chunk, e_1_1, parsed, userMsg, gRes, gJson, reply, _a, vRes, vJson, _b, rawBody, chunk, e_2_1, parsed, cleanText, voiceId, safeSpeed, stability, similarityBoost, style, hash, cacheDir, cacheFile, apiRes, detail, data, sentenceTimings, payload, err_1, rawBody, chunk, e_3_1, _c, voiceName, voiceDescription, sampleText, previewRes, _d, _e, _f, _g, previewData, first, saveRes, created, _h, err_2, rawBody, chunk, e_4_1, _j, prompt_1, modelId, duration, resolution, aspectRatio, targetModel, hfRes, _k, _l, _m, _o, hfData, err_3, requestId, stRes, data, videoUrl, err_4;
                var _p, _q;
                var _r, req_1, req_1_1, _s, req_2, req_2_1, _t, req_3, req_3_1, _u, req_4, req_4_1;
                var _v, e_1, _w, _x, _y, e_2, _z, _0, _1, e_3, _2, _3, _4, e_4, _5, _6;
                var _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24;
                return __generator(this, function (_25) {
                    switch (_25.label) {
                        case 0:
                            env = loadEnv(server.config.mode, process.cwd(), '');
                            elevenLabsKey = env.ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
                            hfCredentials = env.HF_CREDENTIALS || process.env.HF_CREDENTIALS;
                            geminiApiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
                            urlPath = (req.url || '').split('?')[0];
                            if (!(req.method === 'POST' && urlPath === '/companion/chat')) return [3 /*break*/, 18];
                            rawBody = '';
                            _25.label = 1;
                        case 1:
                            _25.trys.push([1, 6, 7, 12]);
                            _r = true, req_1 = __asyncValues(req);
                            _25.label = 2;
                        case 2: return [4 /*yield*/, req_1.next()];
                        case 3:
                            if (!(req_1_1 = _25.sent(), _v = req_1_1.done, !_v)) return [3 /*break*/, 5];
                            _x = req_1_1.value;
                            _r = false;
                            chunk = _x;
                            rawBody += chunk;
                            _25.label = 4;
                        case 4:
                            _r = true;
                            return [3 /*break*/, 2];
                        case 5: return [3 /*break*/, 12];
                        case 6:
                            e_1_1 = _25.sent();
                            e_1 = { error: e_1_1 };
                            return [3 /*break*/, 12];
                        case 7:
                            _25.trys.push([7, , 10, 11]);
                            if (!(!_r && !_v && (_w = req_1.return))) return [3 /*break*/, 9];
                            return [4 /*yield*/, _w.call(req_1)];
                        case 8:
                            _25.sent();
                            _25.label = 9;
                        case 9: return [3 /*break*/, 11];
                        case 10:
                            if (e_1) throw e_1.error;
                            return [7 /*endfinally*/];
                        case 11: return [7 /*endfinally*/];
                        case 12:
                            parsed = JSON.parse(rawBody || '{}');
                            userMsg = (parsed.message || '').trim();
                            if (!geminiApiKey || !userMsg) {
                                res.statusCode = 200;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ available: false }));
                                return [2 /*return*/];
                            }
                            _25.label = 13;
                        case 13:
                            _25.trys.push([13, 16, , 17]);
                            return [4 /*yield*/, fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=".concat(encodeURIComponent(geminiApiKey)), {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        systemInstruction: {
                                            parts: [
                                                {
                                                    text: 'You are "Lifestyle Companion" inside the Natural Lifestyle platform. Help learners understand health wellness, evidence-based study habits (Pomodoro, active recall, spaced repetition), Indian cultural/scientific facts (distinguishing tradition from scientific evidence), study schedules, and quiz concepts. NEVER diagnose medical conditions or prescribe treatments; clearly recommend licensed healthcare professionals for symptoms or medical advice. Keep responses concise, warm, structured, and factual.\nPlatform Context:\n' +
                                                        (parsed.contextSummary || ''),
                                                },
                                            ],
                                        },
                                        contents: [{ role: 'user', parts: [{ text: userMsg }] }],
                                    }),
                                })];
                        case 14:
                            gRes = _25.sent();
                            if (!gRes.ok) {
                                res.statusCode = 200;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ available: false }));
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, gRes.json()];
                        case 15:
                            gJson = (_25.sent());
                            reply = (_11 = (_10 = (_9 = (_8 = (_7 = gJson.candidates) === null || _7 === void 0 ? void 0 : _7[0]) === null || _8 === void 0 ? void 0 : _8.content) === null || _9 === void 0 ? void 0 : _9.parts) === null || _10 === void 0 ? void 0 : _10[0]) === null || _11 === void 0 ? void 0 : _11.text;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ available: Boolean(reply), reply: reply }));
                            return [3 /*break*/, 17];
                        case 16:
                            _a = _25.sent();
                            res.statusCode = 200;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ available: false }));
                            return [3 /*break*/, 17];
                        case 17: return [2 /*return*/];
                        case 18:
                            if (req.method === 'GET' && urlPath === '/health') {
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({
                                    ok: true,
                                    service: 'natural-lifestyle-local-api',
                                    elevenLabsConfigured: Boolean(elevenLabsKey),
                                    higgsfieldConfigured: Boolean(hfCredentials),
                                }));
                                return [2 /*return*/];
                            }
                            if (!(req.method === 'GET' && urlPath === '/voices')) return [3 /*break*/, 24];
                            if (!elevenLabsKey) {
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ available: false, voices: [] }));
                                return [2 /*return*/];
                            }
                            _25.label = 19;
                        case 19:
                            _25.trys.push([19, 22, , 23]);
                            return [4 /*yield*/, fetch('https://api.elevenlabs.io/v1/voices', {
                                    headers: { 'xi-api-key': elevenLabsKey },
                                })];
                        case 20:
                            vRes = _25.sent();
                            if (!vRes.ok) {
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ available: false, voices: [] }));
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, vRes.json()];
                        case 21:
                            vJson = (_25.sent());
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ available: true, voices: vJson.voices || [] }));
                            return [3 /*break*/, 23];
                        case 22:
                            _b = _25.sent();
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ available: false, voices: [] }));
                            return [3 /*break*/, 23];
                        case 23: return [2 /*return*/];
                        case 24:
                            if (!(req.method === 'POST' && urlPath === '/tts')) return [3 /*break*/, 43];
                            if (!elevenLabsKey) {
                                res.statusCode = 200;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({
                                    available: false,
                                    reason: 'ELEVENLABS_API_KEY is not configured in .env.local yet.',
                                }));
                                return [2 /*return*/];
                            }
                            rawBody = '';
                            _25.label = 25;
                        case 25:
                            _25.trys.push([25, 30, 31, 36]);
                            _s = true, req_2 = __asyncValues(req);
                            _25.label = 26;
                        case 26: return [4 /*yield*/, req_2.next()];
                        case 27:
                            if (!(req_2_1 = _25.sent(), _y = req_2_1.done, !_y)) return [3 /*break*/, 29];
                            _0 = req_2_1.value;
                            _s = false;
                            chunk = _0;
                            rawBody += chunk;
                            _25.label = 28;
                        case 28:
                            _s = true;
                            return [3 /*break*/, 26];
                        case 29: return [3 /*break*/, 36];
                        case 30:
                            e_2_1 = _25.sent();
                            e_2 = { error: e_2_1 };
                            return [3 /*break*/, 36];
                        case 31:
                            _25.trys.push([31, , 34, 35]);
                            if (!(!_s && !_y && (_z = req_2.return))) return [3 /*break*/, 33];
                            return [4 /*yield*/, _z.call(req_2)];
                        case 32:
                            _25.sent();
                            _25.label = 33;
                        case 33: return [3 /*break*/, 35];
                        case 34:
                            if (e_2) throw e_2.error;
                            return [7 /*endfinally*/];
                        case 35: return [7 /*endfinally*/];
                        case 36:
                            _25.trys.push([36, 41, , 42]);
                            parsed = JSON.parse(rawBody || '{}');
                            cleanText = (parsed.text || '').replace(/\s+/g, ' ').trim();
                            if (!cleanText) {
                                res.statusCode = 400;
                                res.end(JSON.stringify({ error: 'Missing narration text.' }));
                                return [2 /*return*/];
                            }
                            voiceId = parsed.voiceId || 'cgSgspJ2msm6clMCkdW9';
                            safeSpeed = Math.min(1.2, Math.max(0.7, Number(parsed.speed) || 0.94));
                            stability = Math.min(1, Math.max(0, (_13 = (_12 = parsed.voiceSettings) === null || _12 === void 0 ? void 0 : _12.stability) !== null && _13 !== void 0 ? _13 : 0.5));
                            similarityBoost = Math.min(1, Math.max(0, (_15 = (_14 = parsed.voiceSettings) === null || _14 === void 0 ? void 0 : _14.similarityBoost) !== null && _15 !== void 0 ? _15 : 0.78));
                            style = Math.min(1, Math.max(0, (_17 = (_16 = parsed.voiceSettings) === null || _16 === void 0 ? void 0 : _16.style) !== null && _17 !== void 0 ? _17 : 0.18));
                            hash = crypto
                                .createHash('sha256')
                                .update("".concat(voiceId, "|").concat(safeSpeed.toFixed(2), "|").concat(stability.toFixed(2), "|").concat(similarityBoost.toFixed(2), "|").concat(style.toFixed(2), "|").concat(cleanText))
                                .digest('hex')
                                .slice(0, 24);
                            cacheDir = path.resolve(process.cwd(), '.tts-cache');
                            cacheFile = path.join(cacheDir, "".concat(hash, ".json"));
                            if (!parsed.forceRegenerate && fs.existsSync(cacheFile)) {
                                res.setHeader('Content-Type', 'application/json');
                                res.end(fs.readFileSync(cacheFile, 'utf8'));
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, fetch("https://api.elevenlabs.io/v1/text-to-speech/".concat(encodeURIComponent(voiceId), "/with-timestamps"), {
                                    method: 'POST',
                                    headers: {
                                        'xi-api-key': elevenLabsKey,
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                        text: cleanText,
                                        model_id: 'eleven_multilingual_v2',
                                        voice_settings: {
                                            stability: stability,
                                            similarity_boost: similarityBoost,
                                            style: style,
                                            use_speaker_boost: true,
                                            speed: safeSpeed,
                                        },
                                    }),
                                })];
                        case 37:
                            apiRes = _25.sent();
                            if (!!apiRes.ok) return [3 /*break*/, 39];
                            return [4 /*yield*/, apiRes.text().catch(function () { return ''; })];
                        case 38:
                            detail = _25.sent();
                            res.statusCode = apiRes.status;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ error: detail || 'ElevenLabs API request failed.' }));
                            return [2 /*return*/];
                        case 39: return [4 /*yield*/, apiRes.json()];
                        case 40:
                            data = (_25.sent());
                            sentenceTimings = mapAlignmentToSentences(cleanText, data.alignment);
                            payload = JSON.stringify({
                                audioBase64: data.audio_base64,
                                mimeType: 'audio/mpeg',
                                sentenceTimings: sentenceTimings,
                            });
                            fs.mkdirSync(cacheDir, { recursive: true });
                            fs.writeFileSync(cacheFile, payload, 'utf8');
                            res.setHeader('Content-Type', 'application/json');
                            res.end(payload);
                            return [3 /*break*/, 42];
                        case 41:
                            err_1 = _25.sent();
                            res.statusCode = 500;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ error: err_1.message || 'Local TTS failed.' }));
                            return [3 /*break*/, 42];
                        case 42: return [2 /*return*/];
                        case 43:
                            if (!(req.method === 'POST' && urlPath === '/voices/design')) return [3 /*break*/, 66];
                            if (!elevenLabsKey) {
                                res.statusCode = 503;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ error: 'ELEVENLABS_API_KEY is not configured in .env.local.' }));
                                return [2 /*return*/];
                            }
                            rawBody = '';
                            _25.label = 44;
                        case 44:
                            _25.trys.push([44, 49, 50, 55]);
                            _t = true, req_3 = __asyncValues(req);
                            _25.label = 45;
                        case 45: return [4 /*yield*/, req_3.next()];
                        case 46:
                            if (!(req_3_1 = _25.sent(), _1 = req_3_1.done, !_1)) return [3 /*break*/, 48];
                            _3 = req_3_1.value;
                            _t = false;
                            chunk = _3;
                            rawBody += chunk;
                            _25.label = 47;
                        case 47:
                            _t = true;
                            return [3 /*break*/, 45];
                        case 48: return [3 /*break*/, 55];
                        case 49:
                            e_3_1 = _25.sent();
                            e_3 = { error: e_3_1 };
                            return [3 /*break*/, 55];
                        case 50:
                            _25.trys.push([50, , 53, 54]);
                            if (!(!_t && !_1 && (_2 = req_3.return))) return [3 /*break*/, 52];
                            return [4 /*yield*/, _2.call(req_3)];
                        case 51:
                            _25.sent();
                            _25.label = 52;
                        case 52: return [3 /*break*/, 54];
                        case 53:
                            if (e_3) throw e_3.error;
                            return [7 /*endfinally*/];
                        case 54: return [7 /*endfinally*/];
                        case 55:
                            _25.trys.push([55, 64, , 65]);
                            _c = JSON.parse(rawBody || '{}'), voiceName = _c.voiceName, voiceDescription = _c.voiceDescription, sampleText = _c.sampleText;
                            return [4 /*yield*/, fetch('https://api.elevenlabs.io/v1/text-to-voice/create-previews', {
                                    method: 'POST',
                                    headers: {
                                        'xi-api-key': elevenLabsKey,
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                        voice_description: voiceDescription ||
                                            'A very soft, soothing, warm, slightly breathy English female wellness educator with gentle conversational warmth.',
                                        text: sampleText ||
                                            'Welcome to Natural Lifestyle. Take a calm breath as we explore simple habits for deep and peaceful sleep.',
                                    }),
                                })];
                        case 56:
                            previewRes = _25.sent();
                            if (!!previewRes.ok) return [3 /*break*/, 58];
                            res.statusCode = previewRes.status;
                            res.setHeader('Content-Type', 'application/json');
                            _e = (_d = res).end;
                            _g = (_f = JSON).stringify;
                            _p = {};
                            return [4 /*yield*/, previewRes.text()];
                        case 57:
                            _e.apply(_d, [_g.apply(_f, [(_p.error = _25.sent(), _p)])]);
                            return [2 /*return*/];
                        case 58: return [4 /*yield*/, previewRes.json()];
                        case 59:
                            previewData = (_25.sent());
                            first = (_18 = previewData.previews) === null || _18 === void 0 ? void 0 : _18[0];
                            if (!first) {
                                res.statusCode = 500;
                                res.end(JSON.stringify({ error: 'No generated preview returned.' }));
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, fetch('https://api.elevenlabs.io/v1/text-to-voice/create', {
                                    method: 'POST',
                                    headers: {
                                        'xi-api-key': elevenLabsKey,
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                        voice_name: voiceName || 'Natural Lifestyle Soft Storyteller',
                                        voice_description: voiceDescription || 'Soothing female health narrator',
                                        generated_voice_id: first.generated_voice_id,
                                    }),
                                })];
                        case 60:
                            saveRes = _25.sent();
                            if (!saveRes.ok) return [3 /*break*/, 62];
                            return [4 /*yield*/, saveRes.json()];
                        case 61:
                            _h = (_25.sent());
                            return [3 /*break*/, 63];
                        case 62:
                            _h = {};
                            _25.label = 63;
                        case 63:
                            created = _h;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({
                                voiceId: created.voice_id || first.generated_voice_id,
                                previewAudioBase64: first.audio_base_64,
                            }));
                            return [3 /*break*/, 65];
                        case 64:
                            err_2 = _25.sent();
                            res.statusCode = 500;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ error: err_2.message || 'Voice Design failed.' }));
                            return [3 /*break*/, 65];
                        case 65: return [2 /*return*/];
                        case 66:
                            if (!(req.method === 'POST' && urlPath === '/animation/higgsfield/generate')) return [3 /*break*/, 85];
                            if (!hfCredentials) {
                                res.statusCode = 200;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({
                                    available: false,
                                    error: 'HF_CREDENTIALS (KEY_ID:KEY_SECRET) is not configured in .env.local yet.',
                                }));
                                return [2 /*return*/];
                            }
                            rawBody = '';
                            _25.label = 67;
                        case 67:
                            _25.trys.push([67, 72, 73, 78]);
                            _u = true, req_4 = __asyncValues(req);
                            _25.label = 68;
                        case 68: return [4 /*yield*/, req_4.next()];
                        case 69:
                            if (!(req_4_1 = _25.sent(), _4 = req_4_1.done, !_4)) return [3 /*break*/, 71];
                            _6 = req_4_1.value;
                            _u = false;
                            chunk = _6;
                            rawBody += chunk;
                            _25.label = 70;
                        case 70:
                            _u = true;
                            return [3 /*break*/, 68];
                        case 71: return [3 /*break*/, 78];
                        case 72:
                            e_4_1 = _25.sent();
                            e_4 = { error: e_4_1 };
                            return [3 /*break*/, 78];
                        case 73:
                            _25.trys.push([73, , 76, 77]);
                            if (!(!_u && !_4 && (_5 = req_4.return))) return [3 /*break*/, 75];
                            return [4 /*yield*/, _5.call(req_4)];
                        case 74:
                            _25.sent();
                            _25.label = 75;
                        case 75: return [3 /*break*/, 77];
                        case 76:
                            if (e_4) throw e_4.error;
                            return [7 /*endfinally*/];
                        case 77: return [7 /*endfinally*/];
                        case 78:
                            _25.trys.push([78, 83, , 84]);
                            _j = JSON.parse(rawBody || '{}'), prompt_1 = _j.prompt, modelId = _j.modelId, duration = _j.duration, resolution = _j.resolution, aspectRatio = _j.aspectRatio;
                            targetModel = modelId || 'bytedance/seedance-2.5/text-to-video';
                            return [4 /*yield*/, fetch("https://platform.higgsfield.ai/".concat(targetModel), {
                                    method: 'POST',
                                    headers: {
                                        Authorization: "Key ".concat(hfCredentials),
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                        prompt: prompt_1,
                                        duration: duration || 5,
                                        resolution: resolution || '720p',
                                        aspect_ratio: aspectRatio || '16:9',
                                        output_format: 'mp4',
                                        generate_audio: false,
                                    }),
                                })];
                        case 79:
                            hfRes = _25.sent();
                            if (!!hfRes.ok) return [3 /*break*/, 81];
                            res.statusCode = hfRes.status;
                            res.setHeader('Content-Type', 'application/json');
                            _l = (_k = res).end;
                            _o = (_m = JSON).stringify;
                            _q = {};
                            return [4 /*yield*/, hfRes.text()];
                        case 80:
                            _l.apply(_k, [_o.apply(_m, [(_q.error = _25.sent(), _q)])]);
                            return [2 /*return*/];
                        case 81: return [4 /*yield*/, hfRes.json()];
                        case 82:
                            hfData = (_25.sent());
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({
                                available: true,
                                requestId: hfData.request_id,
                                statusUrl: hfData.status_url,
                                status: hfData.status || 'queued',
                            }));
                            return [3 /*break*/, 84];
                        case 83:
                            err_3 = _25.sent();
                            res.statusCode = 500;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ error: err_3.message || 'Higgsfield failed.' }));
                            return [3 /*break*/, 84];
                        case 84: return [2 /*return*/];
                        case 85:
                            if (!(req.method === 'GET' && urlPath.startsWith('/animation/higgsfield/status/'))) return [3 /*break*/, 91];
                            requestId = decodeURIComponent(urlPath.replace('/animation/higgsfield/status/', ''));
                            if (!hfCredentials) {
                                res.statusCode = 200;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ status: 'unavailable', error: 'HF_CREDENTIALS not configured.' }));
                                return [2 /*return*/];
                            }
                            _25.label = 86;
                        case 86:
                            _25.trys.push([86, 89, , 90]);
                            return [4 /*yield*/, fetch("https://platform.higgsfield.ai/requests/".concat(encodeURIComponent(requestId), "/status"), { headers: { Authorization: "Key ".concat(hfCredentials) } })];
                        case 87:
                            stRes = _25.sent();
                            return [4 /*yield*/, stRes.json()];
                        case 88:
                            data = (_25.sent());
                            videoUrl = ((_19 = data.video) === null || _19 === void 0 ? void 0 : _19.url) ||
                                ((_21 = (_20 = data.output) === null || _20 === void 0 ? void 0 : _20.video) === null || _21 === void 0 ? void 0 : _21.url) ||
                                ((_22 = data.output) === null || _22 === void 0 ? void 0 : _22.url) ||
                                ((_24 = (_23 = data.result) === null || _23 === void 0 ? void 0 : _23.video) === null || _24 === void 0 ? void 0 : _24.url);
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({
                                status: data.status || 'processing',
                                videoUrl: videoUrl,
                                error: data.error,
                            }));
                            return [3 /*break*/, 90];
                        case 89:
                            err_4 = _25.sent();
                            res.statusCode = 500;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ error: err_4.message || 'Status lookup failed.' }));
                            return [3 /*break*/, 90];
                        case 90: return [2 /*return*/];
                        case 91:
                            next();
                            return [2 /*return*/];
                    }
                });
            }); });
        },
    };
}
export default defineConfig({
    plugins: [react(), localElevenLabsMiddleware()],
    server: {
        port: 5173,
        host: true,
        watch: {
            ignored: ['**/public/videos/**'],
        },
    },
});
