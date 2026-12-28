// ==UserScript==
// @name         ChessBot (Premium UI)
// @namespace    http://tampermonkey.net/
// @version      4.0
// @description  Chess assistance with reliable Stockfish engine, custom SVG hints (arrows + squares + neon), smoke trail, auto-move and diagnostic status.
// @author       ChessBot
// @match        *://*.chess.com/*
// @match        *://*.lichess.org/*
// @require      https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js
// @grant        GM_xmlhttpRequest
// @connect      unpkg.com
// @connect      cdnjs.cloudflare.com
// ==/UserScript==

(function() {
    'use strict';

    const DEFAULT_AVATAR = "data:image/jpeg;base64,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";

    // ================= КОНФИГУРАЦИЯ =================
    const STORAGE_KEY = 'chessbot_v3_1';
    const defaultCfg = {
        engine: 'nova',
        elo: 1500,
        displayMode: 'both',      // 'arrow' | 'square' | 'both'
        arrowColor: '#10b981',
        squareColor: '#34d399',
        neonGlow: true,
        neonColor: '#10b981',
        neonIntensity: 14,
        trailEnabled: true,
        trailColor: '#34d399',
        trailLength: 12,
        multiMove: true,
        autoMove: false,
        autoDelay: 300,
        avatarUrl: ''
    };

    const cfg = { ...defaultCfg, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
    const saveCfg = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));

    // ================= ДИАГНОСТИКА И СОСТОЯНИЕ =================
    let worker = null;
    let isReady = false;
    let isThinking = false;
    let engineError = null;
    let currentPvs = [];
    let lastFen = null;
    let lastAnalyzedFen = null;
    let lastMoves = [];
    let isExecutingMove = false;

    const diag = {
        engine: 'Загрузка...',
        board: 'Поиск...',
        fen: 'Нет',
        turn: '?',
        lastMove: '—'
    };

    const updateDiagUI = () => {
        const statusEl = document.getElementById('cb-status');
        if (statusEl) statusEl.textContent = diag.lastMove !== '—' ? diag.lastMove : diag.engine;

        const dEngine = document.getElementById('cb-diag-engine');
        const dBoard = document.getElementById('cb-diag-board');
        const dTurn = document.getElementById('cb-diag-turn');
        const dFen = document.getElementById('cb-diag-fen');
        if (dEngine) {
            dEngine.textContent = diag.engine;
            dEngine.style.color = isReady ? '#86efac' : (engineError ? '#fca5a5' : '#fde047');
        }
        if (dBoard) {
            dBoard.textContent = diag.board;
            dBoard.style.color = diag.board.includes('OK') ? '#86efac' : '#fca5a5';
        }
        if (dTurn) dTurn.textContent = diag.turn;
        if (dFen) dFen.textContent = diag.fen;
    };

    const setStatus = (txt) => {
        diag.lastMove = txt;
        updateDiagUI();
    };

    // ================= ЗАГРУЗКА ДВИЖКА (С FALLBACK-ЗЕРКАЛАМИ) =================
    const ENGINE_URLS = [
        'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js',
        'https://unpkg.com/stockfish.js@10.0.2/stockfish.js'
    ];

    const loadScriptText = (url) => new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest === 'function') {
            GM_xmlhttpRequest({
                method: 'GET',
                url,
                timeout: 15000,
                onload: (res) => (res.status === 200 && res.responseText.length > 10000) ? resolve(res.responseText) : reject(new Error('HTTP ' + res.status)),
                onerror: () => reject(new Error('Network error')),
                ontimeout: () => reject(new Error('Timeout'))
            });
        } else {
            fetch(url).then(r => r.text()).then(resolve).catch(reject);
        }
    });

    const initEngine = async () => {
        diag.engine = 'Загрузка SF...';
        updateDiagUI();

        for (const url of ENGINE_URLS) {
            try {
                const codeText = await loadScriptText(url);
                const blob = new Blob([codeText], { type: 'application/javascript' });
                worker = new Worker(URL.createObjectURL(blob));
                worker.onmessage = handleEngineMessage;
                worker.onerror = (err) => {
                    engineError = err.message || 'Worker error';
                    diag.engine = 'Ошибка Worker';
                    updateDiagUI();
                };
                worker.postMessage('uci');
                return;
            } catch (e) {
                console.warn('[ChessBot] Mirror failed:', url, e);
            }
        }
        engineError = 'Не удалось скачать Stockfish';
        diag.engine = 'Ошибка сети';
        setStatus('Нет движка');
    };

    const handleEngineMessage = (e) => {
        const msg = typeof e.data === 'string' ? e.data : '';
        if (!msg) return;

        if (msg === 'uciok') {
            isReady = true;
            engineError = null;
            diag.engine = 'Stockfish OK';
            worker.postMessage('setoption name UCI_LimitStrength value true');
            applyStrength();
            setStatus('Готов');
            analyze(true);
            return;
        }

        if (msg.startsWith('info') && msg.includes(' pv ')) {
            const mpv = msg.match(/multipv (\d+)/);
            const pv = msg.match(/ pv ([a-h][1-8][a-h][1-8][qrbn]?)/);
            if (pv) {
                const idx = mpv ? parseInt(mpv[1], 10) - 1 : 0;
                currentPvs[idx] = pv[1];
            }
        }

        if (msg.startsWith('bestmove')) {
            isThinking = false;
            const bm = msg.split(' ')[1];
            const pvs = currentPvs.filter(Boolean);
            currentPvs = [];
            const chosen = (bm && bm !== '(none)' && bm !== '0000') ? bm : (pvs[0] || null);
            const allMoves = cfg.multiMove && pvs.length ? pvs.slice(0, 3) : (chosen ? [chosen] : []);
            if (chosen) {
                onBestMove(chosen, allMoves);
            } else {
                setStatus('Нет ходов');
            }
        }
    };

    const applyStrength = () => {
        if (!worker || !isReady) return;
        worker.postMessage(`setoption name UCI_Elo value ${cfg.elo}`);
        worker.postMessage(`setoption name MultiPV value ${cfg.multiMove ? 3 : 1}`);
        let skill = 20;
        if (cfg.engine === 'nova') skill = Math.max(2, Math.round((cfg.elo / 3000) * 12));
        if (cfg.engine === 'maia') skill = Math.max(1, Math.round((cfg.elo / 3000) * 8));
        worker.postMessage(`setoption name Skill Level value ${skill}`);
    };

    // ================= НАДЁЖНОЕ ПОЛУЧЕНИЕ ДОСКИ И FEN =================
    const getBoardElement = () => {
        return document.querySelector('wc-chess-board') ||
               document.querySelector('chess-board') ||
               document.querySelector('cg-board');
    };

    const isBoardFlipped = (board) => {
        if (!board) return false;
        if (board.classList.contains('flipped')) return true;
        if (board.getAttribute('flipped') === 'true') return true;
        if (document.querySelector('.orientation-black')) return true;
        const wrap = board.closest('.cg-wrap');
        if (wrap && wrap.classList.contains('orientation-black')) return true;
        return false;
    };

    // Читаем позицию прямо из DOM фигур, если внутренний API getFEN недоступен!
    const readChessComDomFEN = (board) => {
        const pieces = board.querySelectorAll('.piece');
        if (!pieces || pieces.length === 0) return null;

        const grid = Array.from({ length: 8 }, () => Array(8).fill(null));
        const map = {
            wp: 'P', wn: 'N', wb: 'B', wr: 'R', wq: 'Q', wk: 'K',
            bp: 'p', bn: 'n', bb: 'b', br: 'r', bq: 'q', bk: 'k'
        };

        let foundCount = 0;
        pieces.forEach(p => {
            const cls = p.className || '';
            const typeMatch = cls.match(/\b([wb][pnbrqk])\b/);
            const sqMatch = cls.match(/\bsquare-(\d)(\d)\b/);
            if (typeMatch && sqMatch) {
                const file = parseInt(sqMatch[1], 10) - 1; // 0..7 (a..h)
                const rank = parseInt(sqMatch[2], 10) - 1; // 0..7 (1..8)
                if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
                    grid[7 - rank][file] = map[typeMatch[1]];
                    foundCount++;
                }
            }
        });

        if (foundCount < 2) return null;

        let rows = [];
        for (let r = 0; r < 8; r++) {
            let empty = 0;
            let rowStr = '';
            for (let c = 0; c < 8; c++) {
                if (!grid[r][c]) {
                    empty++;
                } else {
                    if (empty > 0) { rowStr += empty; empty = 0; }
                    rowStr += grid[r][c];
                }
            }
            if (empty > 0) rowStr += empty;
            rows.push(rowStr);
        }

        // Определяем чей ход по подсветке последнего хода (.highlight)
        let turn = isBoardFlipped(board) ? 'b' : 'w';
        const highlights = board.querySelectorAll('.highlight');
        highlights.forEach(h => {
            const sqMatch = (h.className || '').match(/\bsquare-(\d)(\d)\b/);
            if (sqMatch) {
                const file = parseInt(sqMatch[1], 10) - 1;
                const rank = parseInt(sqMatch[2], 10) - 1;
                const pieceOnSq = grid[7 - rank]?.[file];
                if (pieceOnSq) {
                    // На подсвеченной клетке стоит фигура, которая только что походила
                    const movedColor = pieceOnSq === pieceOnSq.toUpperCase() ? 'w' : 'b';
                    turn = movedColor === 'w' ? 'b' : 'w';
                }
            }
        });

        return `${rows.join('/')} ${turn} KQkq - 0 1`;
    };

    const getFEN = () => {
        const board = getBoardElement();
        if (!board) {
            diag.board = 'Не найдена';
            diag.fen = 'Нет';
            diag.turn = '?';
            updateDiagUI();
            return null;
        }
        diag.board = `OK (${board.tagName.toLowerCase()})`;

        let fen = null;
        // 1. Lichess API
        try {
            const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
            const f = pageWin.lichess?.analysis?.tree?.current?.fen;
            if (f) fen = f;
        } catch (e) {}

        // 2. Chess.com internal game API
        if (!fen) {
            try {
                if (board.game && typeof board.game.getFEN === 'function') {
                    fen = board.game.getFEN();
                }
            } catch (e) {}
        }

        // 3. Fallback: прямое чтение фигур из DOM Chess.com
        if (!fen) {
            fen = readChessComDomFEN(board);
        }

        if (fen) {
            const parts = fen.split(' ');
            const activeColor = parts[1] === 'b' ? 'b' : 'w';
            const playerColor = isBoardFlipped(board) ? 'b' : 'w';
            diag.fen = parts[0].slice(0, 18) + '...';
            diag.turn = `${activeColor === 'w' ? 'Белые' : 'Чёрные'} (${activeColor === playerColor ? 'Ваш ход' : 'Соперник'})`;
        } else {
            diag.fen = 'Ошибка чтения';
            diag.turn = '?';
        }
        updateDiagUI();
        return fen;
    };

    const isMyTurn = (fen, board) => {
        if (!fen || !board) return false;
        const activeColor = fen.split(' ')[1] || 'w';
        const playerColor = isBoardFlipped(board) ? 'b' : 'w';
        return activeColor === playerColor;
    };

    // ================= АНАЛИЗ (ТОЛЬКО ДЛЯ НАШЕГО ХОДА) =================
    const analyze = (force = false) => {
        const board = getBoardElement();
        const fen = getFEN();

        if (!board || !fen) {
            clearHints();
            lastMoves = [];
            if (!board) setStatus('Нет доски');
            return;
        }

        // Строго проверяем, что сейчас наш ход — противнику подсказку не рисуем!
        if (!isMyTurn(fen, board)) {
            if (isThinking && worker) {
                worker.postMessage('stop');
                isThinking = false;
            }
            clearHints();
            lastMoves = [];
            lastAnalyzedFen = fen.split(' ').slice(0, 2).join(' ');
            setStatus('Ход соперника');
            return;
        }

        if (!worker || !isReady) {
            setStatus(diag.engine);
            return;
        }

        // Проверяем, изменилась ли позиция
        const boardStateKey = fen.split(' ').slice(0, 2).join(' ');
        if (!force && boardStateKey === lastAnalyzedFen && lastMoves.length > 0) {
            drawHints(lastMoves);
            return;
        }

        lastFen = fen;
        lastAnalyzedFen = boardStateKey;
        isThinking = true;
        currentPvs = [];

        applyStrength();
        worker.postMessage('stop');
        worker.postMessage(`position fen ${fen}`);
        worker.postMessage('go depth 12');
        setStatus('Думает...');
    };

    const onBestMove = (best, allMoves) => {
        const board = getBoardElement();
        const currentFen = getFEN();
        // Повторно сверяем, не сходил ли уже игрок вручную пока движок думал
        if (!board || !currentFen || !isMyTurn(currentFen, board)) {
            clearHints();
            lastMoves = [];
            setStatus('Ход соперника');
            return;
        }

        const from = best.substring(0, 2);
        const to = best.substring(2, 4);
        const promo = best.substring(4, 5) || 'q';
        lastMoves = allMoves;
        setStatus(`${from} ➔ ${to}`);
        drawHints(allMoves);

        if (cfg.autoMove && !isExecutingMove) {
            isExecutingMove = true;
            setTimeout(() => {
                executeMove(from, to, promo);
                setTimeout(() => { isExecutingMove = false; }, 350);
            }, cfg.autoDelay);
        }
    };

    // ================= КООРДИНАТЫ КЛЕТОК =================
    const getSquareRect = (sq) => {
        const board = getBoardElement();
        if (!board) return null;

        const fileIdx = sq.charCodeAt(0) - 97; // 0..7
        const rankIdx = parseInt(sq[1], 10) - 1; // 0..7
        const ccSqClass = `square-${fileIdx + 1}${rankIdx + 1}`;

        const el = board.querySelector(`.piece.${ccSqClass}, .${ccSqClass}, .square-${sq}`);
        if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.width > 5 && rect.height > 5) return rect;
        }

        const r = board.getBoundingClientRect();
        if (r.width < 10) return null;
        const size = r.width / 8;
        const flipped = isBoardFlipped(board);
        const col = !flipped ? fileIdx : (7 - fileIdx);
        const row = !flipped ? (7 - rankIdx) : rankIdx;
        return {
            left: r.left + col * size,
            top: r.top + row * size,
            width: size,
            height: size
        };
    };

    // ================= СОБСТВЕННЫЙ SVG-СЛОЙ ПОДСКАЗОК (БЕЗ ЗАВИСИМОСТЕЙ) =================
    let hintSvg = null;

    const ensureHintOverlay = () => {
        const board = getBoardElement();
        if (!board) return null;

        if (!hintSvg) {
            hintSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            hintSvg.id = 'cb-hint-overlay';
            hintSvg.setAttribute('viewBox', '0 0 800 800');
            hintSvg.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483640;overflow:visible;transition:filter 0.15s ease;';
            document.body.appendChild(hintSvg);
        }

        const r = board.getBoundingClientRect();
        hintSvg.style.left = `${r.left}px`;
        hintSvg.style.top = `${r.top}px`;
        hintSvg.style.width = `${r.width}px`;
        hintSvg.style.height = `${r.height}px`;
        hintSvg.style.filter = buildNeonFilter();
        return hintSvg;
    };

    const clearHints = () => {
        if (hintSvg) hintSvg.innerHTML = '';
    };

    const sqToSvgCenter = (sq, flipped) => {
        const file = sq.charCodeAt(0) - 97;
        const rank = parseInt(sq[1], 10) - 1;
        const col = !flipped ? file : (7 - file);
        const row = !flipped ? (7 - rank) : rank;
        return { x: col * 100 + 50, y: row * 100 + 50, col, row };
    };

    const buildNeonFilter = () => {
        if (!cfg.neonGlow || cfg.neonIntensity <= 0) return 'none';
        const r1 = Math.max(2, Math.round(cfg.neonIntensity * 0.45));
        const r2 = cfg.neonIntensity;
        const r3 = Math.round(cfg.neonIntensity * 1.7);
        return `drop-shadow(0 0 ${r1}px ${cfg.neonColor}) drop-shadow(0 0 ${r2}px ${cfg.neonColor}) drop-shadow(0 0 ${r3}px ${cfg.neonColor})`;
    };

    const drawHints = (moves) => {
        const svg = ensureHintOverlay();
        const board = getBoardElement();
        if (!svg || !board) return;
        svg.innerHTML = '';
        if (!moves || !moves.length) return;

        // Дополнительная защита: не рисуем, если сейчас не наш ход
        const curFen = getFEN();
        if (curFen && !isMyTurn(curFen, board)) return;

        const flipped = isBoardFlipped(board);
        const ns = 'http://www.w3.org/2000/svg';

        // Создаём <defs> для градиентов и мягких эффектов
        const defs = document.createElementNS(ns, 'defs');

        // Радиальный градиент для подсветки клеток
        const sqGradFrom = document.createElementNS(ns, 'radialGradient');
        sqGradFrom.id = 'cb-sq-grad-from';
        sqGradFrom.innerHTML = `
            <stop offset="0%" stop-color="${cfg.squareColor}" stop-opacity="0.12"/>
            <stop offset="75%" stop-color="${cfg.squareColor}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${cfg.squareColor}" stop-opacity="0.55"/>
        `;
        defs.appendChild(sqGradFrom);

        const sqGradTo = document.createElementNS(ns, 'radialGradient');
        sqGradTo.id = 'cb-sq-grad-to';
        sqGradTo.innerHTML = `
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
            <stop offset="45%" stop-color="${cfg.squareColor}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="${cfg.squareColor}" stop-opacity="0.72"/>
        `;
        defs.appendChild(sqGradTo);
        svg.appendChild(defs);

        // Рисуем в обратном порядке, чтобы лучший ход (idx=0) был поверх альтернативных
        const ordered = moves.map((mv, idx) => ({ mv, idx })).reverse();

        ordered.forEach(({ mv, idx }) => {
            const from = mv.substring(0, 2);
            const to = mv.substring(2, 4);
            const isPrimary = idx === 0;
            const alphaMult = isPrimary ? 1 : (idx === 1 ? 0.5 : 0.3);

            const p1 = sqToSvgCenter(from, flipped);
            const p2 = sqToSvgCenter(to, flipped);

            const group = document.createElementNS(ns, 'g');
            group.style.opacity = alphaMult.toFixed(2);

            // 1. КРАСИВАЯ ПОДСВЕТКА КЛЕТОК
            if (cfg.displayMode === 'square' || cfg.displayMode === 'both') {
                // Клетка старта (мягкая рамка + уголки)
                const rFrom = document.createElementNS(ns, 'rect');
                rFrom.setAttribute('x', p1.col * 100 + 6);
                rFrom.setAttribute('y', p1.row * 100 + 6);
                rFrom.setAttribute('width', '88');
                rFrom.setAttribute('height', '88');
                rFrom.setAttribute('rx', '16');
                rFrom.setAttribute('fill', 'url(#cb-sq-grad-from)');
                rFrom.setAttribute('stroke', cfg.squareColor);
                rFrom.setAttribute('stroke-width', isPrimary ? '4.5' : '3');
                rFrom.setAttribute('stroke-dasharray', isPrimary ? 'none' : '12 6');
                group.appendChild(rFrom);

                // Клетка финиша (яркий градиент + двойная окантовка + прицельное кольцо)
                const rTo = document.createElementNS(ns, 'rect');
                rTo.setAttribute('x', p2.col * 100 + 5);
                rTo.setAttribute('y', p2.row * 100 + 5);
                rTo.setAttribute('width', '90');
                rTo.setAttribute('height', '90');
                rTo.setAttribute('rx', '18');
                rTo.setAttribute('fill', 'url(#cb-sq-grad-to)');
                rTo.setAttribute('stroke', cfg.squareColor);
                rTo.setAttribute('stroke-width', isPrimary ? '5.5' : '3.5');
                group.appendChild(rTo);

                if (isPrimary) {
                    const innerRim = document.createElementNS(ns, 'rect');
                    innerRim.setAttribute('x', p2.col * 100 + 11);
                    innerRim.setAttribute('y', p2.row * 100 + 11);
                    innerRim.setAttribute('width', '78');
                    innerRim.setAttribute('height', '78');
                    innerRim.setAttribute('rx', '13');
                    innerRim.setAttribute('fill', 'none');
                    innerRim.setAttribute('stroke', '#ffffff');
                    innerRim.setAttribute('stroke-opacity', '0.55');
                    innerRim.setAttribute('stroke-width', '2');
                    group.appendChild(innerRim);

                    // Если режим только "Квадрат" — добавляем аккуратную точку-индикатор центра
                    if (cfg.displayMode === 'square') {
                        const ring = document.createElementNS(ns, 'circle');
                        ring.setAttribute('cx', p2.x);
                        ring.setAttribute('cy', p2.y);
                        ring.setAttribute('r', '18');
                        ring.setAttribute('fill', 'none');
                        ring.setAttribute('stroke', '#ffffff');
                        ring.setAttribute('stroke-width', '3.5');
                        ring.setAttribute('stroke-opacity', '0.85');
                        group.appendChild(ring);
                    }
                }
            }

            // 2. КРАСИВАЯ ГРАДИЕНТНАЯ СТРЕЛКА (ВКЛЮЧАЯ ИЗОГНУТУЮ ДЛЯ КОНЯ)
            if (cfg.displayMode === 'arrow' || cfg.displayMode === 'both') {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy);
                if (len < 1) return;

                // Линейный градиент от стартовой клетки к целевой
                const gradId = `cb-arr-grad-${idx}`;
                const linGrad = document.createElementNS(ns, 'linearGradient');
                linGrad.id = gradId;
                linGrad.setAttribute('gradientUnits', 'userSpaceOnUse');
                linGrad.setAttribute('x1', p1.x);
                linGrad.setAttribute('y1', p1.y);
                linGrad.setAttribute('x2', p2.x);
                linGrad.setAttribute('y2', p2.y);
                linGrad.innerHTML = `
                    <stop offset="0%" stop-color="${cfg.arrowColor}" stop-opacity="0.45"/>
                    <stop offset="55%" stop-color="${cfg.arrowColor}" stop-opacity="0.92"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0.98"/>
                `;
                defs.appendChild(linGrad);

                // Проверяем, является ли ход ходом коня (смещение 1x2 или 2x1 клетки)
                const dCol = Math.abs(p2.col - p1.col);
                const dRow = Math.abs(p2.row - p1.row);
                const isKnight = (dCol === 1 && dRow === 2) || (dCol === 2 && dRow === 1);

                // Стартовый кружок на клетке откуда идём
                const startDot = document.createElementNS(ns, 'circle');
                startDot.setAttribute('cx', p1.x);
                startDot.setAttribute('cy', p1.y);
                startDot.setAttribute('r', isPrimary ? '13' : '9');
                startDot.setAttribute('fill', cfg.arrowColor);
                startDot.setAttribute('fill-opacity', '0.75');
                startDot.setAttribute('stroke', '#ffffff');
                startDot.setAttribute('stroke-width', '2.5');
                startDot.setAttribute('stroke-opacity', '0.7');
                group.appendChild(startDot);

                if (isKnight) {
                    // Красивая плавная Г-образная стрелка для коня
                    const elbowX = dCol === 2 ? p2.x : p1.x;
                    const elbowY = dCol === 2 ? p1.y : p2.y;

                    // Укороченный конец перед наконечником
                    const endDx = p2.x - elbowX;
                    const endDy = p2.y - elbowY;
                    const endLen = Math.hypot(endDx, endDy);
                    const ux = endDx / endLen;
                    const uy = endDy / endLen;
                    const nx = -uy;
                    const ny = ux;

                    const headLen = isPrimary ? 34 : 26;
                    const headHalfW = isPrimary ? 23 : 17;
                    const tipX = p2.x - ux * 8;
                    const tipY = p2.y - uy * 8;
                    const baseX = tipX - ux * headLen;
                    const baseY = tipY - uy * headLen;

                    // Плавная кривая Безье от старта через угол к основанию наконечника
                    const pathD = `M ${p1.x} ${p1.y} Q ${elbowX} ${elbowY} ${baseX} ${baseY}`;

                    // Внешняя обводка-подложка
                    const outlinePath = document.createElementNS(ns, 'path');
                    outlinePath.setAttribute('d', pathD);
                    outlinePath.setAttribute('fill', 'none');
                    outlinePath.setAttribute('stroke', '#ffffff');
                    outlinePath.setAttribute('stroke-opacity', '0.5');
                    outlinePath.setAttribute('stroke-width', isPrimary ? '21' : '15');
                    outlinePath.setAttribute('stroke-linecap', 'round');
                    group.appendChild(outlinePath);

                    // Основной градиентный ствол
                    const mainPath = document.createElementNS(ns, 'path');
                    mainPath.setAttribute('d', pathD);
                    mainPath.setAttribute('fill', 'none');
                    mainPath.setAttribute('stroke', `url(#${gradId})`);
                    mainPath.setAttribute('stroke-width', isPrimary ? '16' : '11');
                    mainPath.setAttribute('stroke-linecap', 'round');
                    group.appendChild(mainPath);

                    // Наконечник стрелки
                    const headPts = [
                        `${tipX},${tipY}`,
                        `${baseX + nx * headHalfW},${baseY + ny * headHalfW}`,
                        `${baseX + ux * 6},${baseY + uy * 6}`,
                        `${baseX - nx * headHalfW},${baseY - ny * headHalfW}`
                    ].join(' ');

                    const head = document.createElementNS(ns, 'polygon');
                    head.setAttribute('points', headPts);
                    head.setAttribute('fill', cfg.arrowColor);
                    head.setAttribute('stroke', '#ffffff');
                    head.setAttribute('stroke-width', isPrimary ? '2.5' : '1.5');
                    head.setAttribute('stroke-opacity', '0.8');
                    head.setAttribute('stroke-linejoin', 'round');
                    group.appendChild(head);
                } else {
                    // Прямая аэродинамическая стрелка с вырезом у основания наконечника
                    const ux = dx / len;
                    const uy = dy / len;
                    const nx = -uy;
                    const ny = ux;

                    const startOffset = 14;
                    const endOffset = 8;
                    const headLen = isPrimary ? 38 : 28;
                    const headHalfW = isPrimary ? 24 : 18;
                    const shaftStartHalfW = isPrimary ? 5.5 : 4;
                    const shaftEndHalfW = isPrimary ? 9.5 : 7;

                    const sx = p1.x + ux * startOffset;
                    const sy = p1.y + uy * startOffset;
                    const tipX = p2.x - ux * endOffset;
                    const tipY = p2.y - uy * endOffset;
                    const bx = tipX - ux * headLen;
                    const by = tipY - uy * headLen;
                    const notchX = bx + ux * 6;
                    const notchY = by + uy * 6;

                    const pts = [
                        `${sx + nx * shaftStartHalfW},${sy + ny * shaftStartHalfW}`,
                        `${notchX + nx * shaftEndHalfW},${notchY + ny * shaftEndHalfW}`,
                        `${bx + nx * headHalfW},${by + ny * headHalfW}`,
                        `${tipX},${tipY}`,
                        `${bx - nx * headHalfW},${by - ny * headHalfW}`,
                        `${notchX - nx * shaftEndHalfW},${notchY - ny * shaftEndHalfW}`,
                        `${sx - nx * shaftStartHalfW},${sy - ny * shaftStartHalfW}`
                    ].join(' ');

                    const poly = document.createElementNS(ns, 'polygon');
                    poly.setAttribute('points', pts);
                    poly.setAttribute('fill', `url(#${gradId})`);
                    poly.setAttribute('stroke', '#ffffff');
                    poly.setAttribute('stroke-width', isPrimary ? '2.5' : '1.5');
                    poly.setAttribute('stroke-opacity', '0.72');
                    poly.setAttribute('stroke-linejoin', 'round');
                    group.appendChild(poly);

                    // Тонкий световой блик по центру стрелки для объёма
                    if (isPrimary) {
                        const coreLine = document.createElementNS(ns, 'line');
                        coreLine.setAttribute('x1', sx + ux * 6);
                        coreLine.setAttribute('y1', sy + uy * 6);
                        coreLine.setAttribute('x2', bx);
                        coreLine.setAttribute('y2', by);
                        coreLine.setAttribute('stroke', '#ffffff');
                        coreLine.setAttribute('stroke-width', '3');
                        coreLine.setAttribute('stroke-opacity', '0.45');
                        coreLine.setAttribute('stroke-linecap', 'round');
                        group.appendChild(coreLine);
                    }
                }
            }

            svg.appendChild(group);
        });
    };

    // ================= ДЫМ / НЕОНОВЫЙ СЛЕД ХОДА =================
    let smokeCanvas = null;
    let smokeCtx = null;
    let particles = [];
    let animRunning = false;

    const hexToRgb = (hex) => {
        const clean = hex.replace('#', '');
        const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    };

    const ensureSmokeCanvas = () => {
        if (!smokeCanvas) {
            smokeCanvas = document.createElement('canvas');
            smokeCanvas.id = 'cb-smoke-canvas';
            smokeCanvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483639;';
            document.body.appendChild(smokeCanvas);
            smokeCtx = smokeCanvas.getContext('2d');
            const resize = () => {
                smokeCanvas.width = window.innerWidth;
                smokeCanvas.height = window.innerHeight;
            };
            resize();
            window.addEventListener('resize', resize);
        }
    };

    const spawnSmokePoint = (x, y, intensity = 1) => {
        if (!cfg.trailEnabled) return;
        ensureSmokeCanvas();
        const { r, g, b } = hexToRgb(cfg.trailColor);
        const count = Math.max(2, Math.round((cfg.trailLength / 4) * intensity));

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 1.1 + 0.2;
            const isSpark = Math.random() < 0.35;
            particles.push({
                x: x + (Math.random() - 0.5) * 14,
                y: y + (Math.random() - 0.5) * 14,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 0.35,
                radius: isSpark ? (Math.random() * 3 + 1.5) : (Math.random() * 14 + 8),
                growth: isSpark ? 0.02 : 0.35,
                alpha: isSpark ? 0.95 : 0.42,
                decay: isSpark ? (Math.random() * 0.025 + 0.02) : (Math.random() * 0.015 + 0.012),
                r: isSpark ? Math.min(255, r + 70) : r,
                g: isSpark ? Math.min(255, g + 70) : g,
                b: isSpark ? Math.min(255, b + 70) : b
            });
        }

        if (!animRunning) {
            animRunning = true;
            requestAnimationFrame(renderSmokeLoop);
        }
    };

    const spawnSmokeTrail = (fromSq, toSq) => {
        if (!cfg.trailEnabled) return;
        const r1 = getSquareRect(fromSq);
        const r2 = getSquareRect(toSq);
        if (!r1 || !r2) return;

        const x1 = r1.left + r1.width / 2, y1 = r1.top + r1.height / 2;
        const x2 = r2.left + r2.width / 2, y2 = r2.top + r2.height / 2;
        const steps = Math.max(10, cfg.trailLength * 2);

        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            setTimeout(() => {
                spawnSmokePoint(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 1.2);
            }, i * 14);
        }
    };

    const renderSmokeLoop = () => {
        if (!smokeCtx) { animRunning = false; return; }
        smokeCtx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
        smokeCtx.globalCompositeOperation = 'lighter';

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.radius += p.growth;
            p.alpha -= p.decay;

            if (p.alpha <= 0.01) {
                particles.splice(i, 1);
                continue;
            }

            const grad = smokeCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, `rgba(${p.r}, ${p.g}, ${p.b}, ${p.alpha})`);
            grad.addColorStop(0.5, `rgba(${p.r}, ${p.g}, ${p.b}, ${p.alpha * 0.45})`);
            grad.addColorStop(1, `rgba(${p.r}, ${p.g}, ${p.b}, 0)`);

            smokeCtx.fillStyle = grad;
            smokeCtx.beginPath();
            smokeCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            smokeCtx.fill();
        }

        if (particles.length > 0) {
            requestAnimationFrame(renderSmokeLoop);
        } else {
            animRunning = false;
        }
    };

    // ================= НАДЁЖНЫЙ АВТО-ХОД (NATIVE API + POINTER/TOUCH/MOUSE) =================
    const executeMove = (from, to, promo = 'q') => {
        const board = getBoardElement();
        if (!board) return;

        spawnSmokeTrail(from, to);

        // 1. Попытка выполнить ход напрямую через внутренний API Chess.com (самый надёжный способ)
        try {
            if (board.game && typeof board.game.move === 'function') {
                const res = board.game.move({ from, to, promotion: promo, animate: true, userGenerated: true });
                if (res) return;
            }
        } catch (e) {}

        // 2. Попытка через WebSocket / Lichess или эмуляцию реального клика/перетаскивания по координатам
        const r1 = getSquareRect(from);
        const r2 = getSquareRect(to);
        if (!r1 || !r2) return;

        const x1 = r1.left + r1.width / 2, y1 = r1.top + r1.height / 2;
        const x2 = r2.left + r2.width / 2, y2 = r2.top + r2.height / 2;

        // Временно скрываем наши оверлеи, чтобы elementFromPoint попал строго в фигуру/доску
        const prevSvgDisp = hintSvg ? hintSvg.style.display : '';
        if (hintSvg) hintSvg.style.display = 'none';

        const src = document.elementFromPoint(x1, y1) || board;
        const dst = document.elementFromPoint(x2, y2) || board;

        if (hintSvg) hintSvg.style.display = prevSvgDisp;

        const commonOpts = {
            bubbles: true,
            cancelable: true,
            view: window,
            composed: true
        };

        // Шаг А: Клик-выделение фигуры (работает и на ПК, и на мобильном Chess.com / Lichess)
        src.dispatchEvent(new PointerEvent('pointerdown', { ...commonOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, clientX: x1, clientY: y1 }));
        src.dispatchEvent(new MouseEvent('mousedown', { ...commonOpts, button: 0, buttons: 1, clientX: x1, clientY: y1 }));

        // Плавное перетаскивание до целевой клетки
        const steps = 4;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const cx = x1 + (x2 - x1) * t;
            const cy = y1 + (y2 - y1) * t;
            window.dispatchEvent(new PointerEvent('pointermove', { ...commonOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, clientX: cx, clientY: cy }));
            window.dispatchEvent(new MouseEvent('mousemove', { ...commonOpts, button: 0, buttons: 1, clientX: cx, clientY: cy }));
        }

        dst.dispatchEvent(new PointerEvent('pointerup', { ...commonOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 0, clientX: x2, clientY: y2 }));
        dst.dispatchEvent(new MouseEvent('mouseup', { ...commonOpts, button: 0, buttons: 0, clientX: x2, clientY: y2 }));
        dst.dispatchEvent(new MouseEvent('click', { ...commonOpts, button: 0, buttons: 0, clientX: x2, clientY: y2 }));

        // Шаг Б: На случай если сайт работает в режиме "клик по фигуре -> клик по целевой клетке"
        setTimeout(() => {
            const stillThere = document.querySelector(`.piece.square-${from.charCodeAt(0) - 96}${from[1]}`);
            if (stillThere) {
                dst.dispatchEvent(new PointerEvent('pointerdown', { ...commonOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, clientX: x2, clientY: y2 }));
                dst.dispatchEvent(new MouseEvent('mousedown', { ...commonOpts, button: 0, buttons: 1, clientX: x2, clientY: y2 }));
                dst.dispatchEvent(new PointerEvent('pointerup', { ...commonOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 0, clientX: x2, clientY: y2 }));
                dst.dispatchEvent(new MouseEvent('mouseup', { ...commonOpts, button: 0, buttons: 0, clientX: x2, clientY: y2 }));
            }
            // Автовыбор ферзя при превращении пешки
            setTimeout(() => {
                const promoQueen = document.querySelector('.promotion-piece.wq, .promotion-piece.bq, [data-piece="q"]');
                if (promoQueen) promoQueen.click();
            }, 80);
        }, 60);
    };

    // ================= UI И СТИЛИ =================
    const injectStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            :root {
                --cb-glass: rgba(12, 34, 24, 0.78);
                --cb-glass-dark: rgba(7, 20, 14, 0.92);
                --cb-card: rgba(16, 185, 129, 0.09);
                --cb-card-hover: rgba(16, 185, 129, 0.18);
                --cb-border: rgba(52, 211, 153, 0.30);
                --cb-accent: #10b981;
                --cb-text: #ecfdf5;
                --cb-text-muted: rgba(167, 243, 208, 0.78);
            }

            #cb-float {
                position: fixed; right: 16px; bottom: 100px; width: 52px; height: 52px;
                border-radius: 16px; background: var(--cb-glass-dark); border: 1.5px solid var(--cb-border);
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5), 0 0 16px rgba(16, 185, 129, 0.28); z-index: 2147483646; cursor: grab;
                display: flex; align-items: center; justify-content: center; overflow: hidden;
                transition: transform 0.2s ease, opacity 0.2s; opacity: 0.92;
            }
            #cb-float:hover { opacity: 1; transform: scale(1.06); }
            #cb-float:active { cursor: grabbing; transform: scale(0.95); }
            #cb-float img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; }

            #cb-modal {
                position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0.96);
                width: 400px; max-width: 95vw; max-height: 82vh;
                background: linear-gradient(145deg, rgba(10, 38, 26, 0.88), rgba(6, 20, 14, 0.95));
                backdrop-filter: blur(26px) saturate(180%);
                -webkit-backdrop-filter: blur(26px) saturate(180%);
                border: 1px solid var(--cb-border);
                border-radius: 20px; padding: 12px 13px 13px;
                z-index: 2147483647; color: var(--cb-text);
                font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif;
                opacity: 0; visibility: hidden; pointer-events: none;
                transition: opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.24s, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
                box-shadow: 0 22px 58px rgba(0, 0, 0, 0.68), 0 0 28px rgba(16, 185, 129, 0.16), inset 0 1px 0 rgba(167, 243, 208, 0.18);
                display: flex; flex-direction: column;
            }
            #cb-modal.open { opacity: 1; visibility: visible; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
            #cb-modal.custom-pos { transform: scale(0.96); }
            #cb-modal.custom-pos.open { transform: scale(1); }
            #cb-modal.dragging { transition: none !important; user-select: none; }

            .cb-header {
                display: flex; align-items: center; gap: 8px; margin-bottom: 9px; flex-shrink: 0;
                cursor: grab; touch-action: none; user-select: none;
            }
            .cb-header:active { cursor: grabbing; }
            .cb-avatar {
                width: 30px; height: 30px; border-radius: 9px; overflow: hidden; flex-shrink: 0;
                border: 1px solid rgba(255,255,255,0.25); box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            }
            .cb-avatar img { width: 100%; height: 100%; object-fit: cover; }
            .cb-title {
                font-size: 14.5px; font-weight: 600; letter-spacing: 0.2px; color: #fff;
                text-shadow: 0 1px 4px rgba(0,0,0,0.35);
            }
            .cb-close {
                margin-left: auto; width: 24px; height: 24px; border-radius: 50%; border: none;
                background: transparent; color: rgba(255,255,255,0.65); font-size: 18px;
                cursor: pointer; display: flex; align-items: center; justify-content: center;
                transition: 0.15s; padding: 0;
            }
            .cb-close:hover { background: rgba(255,255,255,0.12); color: #fff; }
            /* Слой с летающими аватарками на фоне меню */
            .cb-bg-avatars {
                position: absolute;
                inset: 0;
                border-radius: 18px;
                overflow: hidden;
                pointer-events: none;
                z-index: 0;
            }
            .cb-bg-avatar-item {
                position: absolute;
                border-radius: 10px;
                object-fit: cover;
                opacity: 0.18;
                filter: blur(0.3px) saturate(1.3);
                box-shadow: 0 0 18px rgba(16, 185, 129, 0.38);
                animation: cbFloatAvatar var(--dur, 7s) cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
                animation-delay: var(--delay, 0s);
                will-change: transform, opacity;
            }
            @keyframes cbFloatAvatar {
                0% {
                    transform: translate(0px, 0px) rotate(0deg) scale(0.6);
                    opacity: 0;
                }
                15% {
                    opacity: 0.32;
                }
                100% {
                    transform: translate(var(--dx1, 140px), var(--dy1, 360px)) rotate(var(--rot, 28deg)) scale(1.25);
                    opacity: 0;
                }
            }
            .cb-header, .cb-body {
                position: relative;
                z-index: 1;
            }

            /* Кастомные SVG-иконки функций */
            .cb-label-wrap {
                display: flex;
                align-items: center;
                gap: 7px;
                min-width: 0;
            }
            .cb-icon-box {
                width: 22px;
                height: 22px;
                border-radius: 7px;
                background: rgba(16, 185, 129, 0.16);
                border: 1px solid rgba(52, 211, 153, 0.28);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                color: #6ee7b7;
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
            }
            .cb-icon-box svg {
                width: 13px;
                height: 13px;
                display: block;
            }
            .cb-pill-title {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }


            .cb-body {
                display: flex; gap: 9px; align-items: stretch; overflow: hidden;
            }

            .cb-left-panel {
                width: 96px; flex-shrink: 0;
                display: flex; flex-direction: column; align-items: center; justify-content: center;
                padding: 2px 0; gap: 6px;
            }
            .cb-3d-wrap {
                width: 84px; height: 84px; display: flex; align-items: center; justify-content: center;
            }
            .cb-3d-board {
                width: 66px; height: 66px;
                display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(8, 1fr);
                transform: perspective(300px) rotateX(46deg) rotateZ(-36deg);
                border: 4px solid #1c1d1b;
                border-radius: 3px;
                box-shadow: -6px 9px 15px rgba(0, 0, 0, 0.55), 0 3px 0 #111210;
                overflow: hidden;
            }
            .cb-3d-cell.light { background: #e8ece6; }
            .cb-3d-cell.dark { background: #1e201d; }
            .cb-status {
                font-size: 11px; font-weight: 600; color: #a7f3d0; text-align: center;
                background: rgba(0,0,0,0.32); padding: 3px 6px; border-radius: 8px;
                width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .cb-force-btn {
                width: 100%; padding: 5px 4px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.18);
                background: linear-gradient(135deg, rgba(16, 185, 129, 0.45), rgba(5, 150, 105, 0.55)); border-color: rgba(52, 211, 153, 0.38); color: #ecfdf5; font-size: 11px; font-weight: 600;
                cursor: pointer; transition: 0.15s; text-align: center;
            }
            .cb-force-btn:hover { background: linear-gradient(135deg, rgba(16, 185, 129, 0.72), rgba(52, 211, 153, 0.65)); box-shadow: 0 0 14px rgba(16, 185, 129, 0.45); }

            .cb-right-panel {
                flex: 1; min-width: 0; overflow-y: auto; max-height: 295px; padding-right: 2px;
                display: flex; flex-direction: column; gap: 5px;
            }
            .cb-right-panel::-webkit-scrollbar { width: 3px; }
            .cb-right-panel::-webkit-scrollbar-thumb { background: rgba(52, 211, 153, 0.35); border-radius: 3px; }

            .cb-pill {
                background: var(--cb-card);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 10px;
                padding: 7px 9px;
                display: flex; align-items: center; justify-content: space-between; gap: 6px;
                transition: background 0.18s ease;
                cursor: pointer;
            }
            .cb-pill:hover { background: var(--cb-card-hover); }
            .cb-pill-col {
                background: var(--cb-card);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 10px;
                padding: 7px 9px;
                display: flex; flex-direction: column; gap: 5px;
            }
            .cb-pill-title {
                font-size: 12.5px; font-weight: 500; color: #fff; line-height: 1.2;
            }
            .cb-pill-right {
                display: flex; align-items: center; gap: 6px; flex-shrink: 0;
            }
            .cb-dots {
                color: rgba(255,255,255,0.65); font-size: 13px; font-weight: 700;
                letter-spacing: 0.5px; line-height: 1; user-select: none;
            }

            .cb-select {
                width: 100%; padding: 5px 7px; border-radius: 7px;
                border: 1px solid rgba(255,255,255,0.15);
                background: rgba(18, 26, 19, 0.65); color: #fff;
                font-size: 12px; font-weight: 500; outline: none; cursor: pointer;
            }

            .cb-slider-row {
                display: flex; align-items: center; gap: 6px; width: 100%;
            }
            .cb-slider {
                flex: 1; min-width: 0; -webkit-appearance: none; height: 4px; border-radius: 3px;
                background: rgba(0, 0, 0, 0.35); outline: none;
            }
            .cb-slider::-webkit-slider-thumb {
                -webkit-appearance: none; width: 13px; height: 13px; border-radius: 50%;
                background: #fff; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,0.45);
            }
            .cb-val {
                font-size: 11.5px; font-weight: 700; color: #6ee7b7; min-width: 32px; text-align: right;
            }

            .cb-segments {
                display: flex; background: rgba(0, 0, 0, 0.28); padding: 2px; border-radius: 8px; gap: 2px; width: 100%;
            }
            .cb-seg-btn {
                flex: 1; padding: 4px 3px; border: none; background: transparent;
                color: var(--cb-text-muted); font-size: 11.5px; font-weight: 600;
                border-radius: 6px; cursor: pointer; transition: 0.15s;
                display: flex; align-items: center; justify-content: center;
            }
            .cb-seg-btn.active {
                background: rgba(16, 185, 129, 0.35); color: #ecfdf5; box-shadow: inset 0 0 0 1px rgba(52, 211, 153, 0.4);
            }

            .cb-color-pair { display: flex; gap: 5px; width: 100%; }
            .cb-color-mini {
                flex: 1; min-width: 0; display: flex; align-items: center; justify-content: space-between;
                background: rgba(0,0,0,0.25); padding: 4px 6px; border-radius: 7px;
                font-size: 11.5px; color: #fff; gap: 4px;
            }
            .cb-color-mini span {
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .cb-color-mini input[type="color"] {
                width: 24px; height: 20px; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.25); border-radius: 5px;
                cursor: pointer; background: transparent; padding: 0;
            }
            .cb-color-mini input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }
            .cb-color-mini input[type="color"]::-webkit-color-swatch { border: none; border-radius: 4px; }

            .cb-presets { display: flex; gap: 4px; width: 100%; }
            .cb-preset-btn {
                flex: 1; min-width: 0; padding: 4px 2px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.12);
                background: rgba(0,0,0,0.22); color: #fff; font-size: 10.5px; font-weight: 600;
                cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 3px;
                white-space: nowrap;
            }
            .cb-preset-btn:hover { background: rgba(255,255,255,0.14); }
            .cb-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; flex-shrink: 0; }

            .cb-switch {
                position: relative; width: 34px; height: 19px; background: rgba(0,0,0,0.38);
                border-radius: 10px; transition: 0.25s; flex-shrink: 0;
            }
            .cb-switch.on { background: linear-gradient(90deg, #10b981, #34d399); box-shadow: 0 0 12px rgba(16, 185, 129, 0.55); }
            .cb-switch::after {
                content: ''; position: absolute; top: 2px; left: 2px; width: 15px; height: 15px;
                border-radius: 50%; background: #ecfdf5; box-shadow: 0 1px 3px rgba(0,0,0,0.35); transition: 0.25s;
            }
            .cb-switch.on::after { left: 17px; }

            /* Блок диагностики */
            .cb-diag-grid {
                display: grid; grid-template-columns: auto 1fr; gap: 3px 8px;
                background: rgba(0,0,0,0.28); padding: 6px 8px; border-radius: 7px;
                font-size: 11px; line-height: 1.35;
            }
            .cb-diag-k { color: rgba(255,255,255,0.6); }
            .cb-diag-v { color: #e2e8f0; font-weight: 600; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

            @media (max-width: 480px) {
                #cb-modal { width: 96vw; padding: 10px; }
                .cb-left-panel { width: 82px; }
                .cb-3d-wrap { width: 72px; height: 72px; }
                .cb-3d-board { width: 56px; height: 56px; }
            }
        `;
        document.head.appendChild(style);
    };


    // ================= КАСТОМНЫЕ МИНИМАЛИСТИЧНЫЕ SVG-ИКОНКИ =================
    const ICONS = {
        multi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>`,
        elo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
        auto: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        speed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
        engine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
        mode: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/><rect x="3" y="3" width="18" height="18" rx="4" stroke-opacity="0.35"/></svg>`,
        colors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
        neon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
        trail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M12.59 19.41A2 2 0 1 0 14 16H2"/><path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
        diag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
        refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;vertical-align:-2px;margin-right:3px;"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`
    };

    const buildFloatingAvatarsHTML = (avatarSrc) => {
        const items = [
            { top: '-12%', left: '8%',  size: 44, dur: 3.2, delay: 0.0, dx1: '-70px',  dy1: '360px', rot: '-25deg' },
            { top: '-15%', left: '25%', size: 38, dur: 2.8, delay: 0.6, dx1: '60px',   dy1: '380px', rot: '22deg'  },
            { top: '-10%', left: '50%', size: 48, dur: 3.5, delay: 1.1, dx1: '-50px',  dy1: '390px', rot: '-18deg' },
            { top: '-14%', left: '72%', size: 40, dur: 3.0, delay: 0.3, dx1: '85px',   dy1: '370px', rot: '30deg'  },
            { top: '-8%',  left: '82%', size: 34, dur: 2.6, delay: 1.6, dx1: '75px',   dy1: '340px', rot: '26deg'  },
            { top: '-11%', left: '15%', size: 32, dur: 2.9, delay: 2.0, dx1: '-85px',  dy1: '350px', rot: '-32deg' }
        ];
        return `<div class="cb-bg-avatars">${items.map(it =>
            `<img class="cb-bg-avatar-item" src="${avatarSrc}" alt="" style="top:${it.top};left:${it.left};width:${it.size}px;height:${it.size}px;--dur:${it.dur}s;--delay:${it.delay}s;--dx1:${it.dx1};--dy1:${it.dy1};--rot:${it.rot};">`
        ).join('')}</div>`;
    };

    const syncColorInputs = () => {
        const a = document.getElementById('cb-arrow-color');
        const s = document.getElementById('cb-square-color');
        const n = document.getElementById('cb-neon-color');
        const t = document.getElementById('cb-trail-color');
        if (a) a.value = cfg.arrowColor;
        if (s) s.value = cfg.squareColor;
        if (n) n.value = cfg.neonColor;
        if (t) t.value = cfg.trailColor;
    };

    const build3DBoardCells = () => {
        let html = '';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const isLight = (r + c) % 2 === 0;
                html += `<div class="cb-3d-cell ${isLight ? 'light' : 'dark'}"></div>`;
            }
        }
        return html;
    };

    const buildUI = () => {
        const avatarSrc = (cfg.avatarUrl && cfg.avatarUrl.startsWith('http')) ? cfg.avatarUrl : DEFAULT_AVATAR;

        const floatBtn = document.createElement('div');
        floatBtn.id = 'cb-float';
        floatBtn.innerHTML = `<img src="${avatarSrc}" alt="ChessBot">`;
        document.body.appendChild(floatBtn);

        const modal = document.createElement('div');
        modal.id = 'cb-modal';
        modal.innerHTML = `
            ${buildFloatingAvatarsHTML(avatarSrc)}
            <div class="cb-header">
                <div class="cb-avatar"><img src="${avatarSrc}" alt="ChessBot"></div>
                <span class="cb-title">ChessBot</span>
                <button class="cb-close" id="cb-close">×</button>
            </div>

            <div class="cb-body">
                <div class="cb-left-panel">
                    <div class="cb-3d-wrap">
                        <div class="cb-3d-board">${build3DBoardCells()}</div>
                    </div>
                    <div class="cb-status" id="cb-status">Загрузка...</div>
                    <button class="cb-force-btn" id="cb-force-btn">${ICONS.refresh}Обновить</button>
                </div>

                <div class="cb-right-panel">
                    <!-- Несколько вариантов ходов -->
                    <div class="cb-pill" id="cb-multi-toggle">
                        <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.multi}</span><span class="cb-pill-title">Несколько вариантов</span></span>
                        <div class="cb-pill-right">
                            <div class="cb-switch ${cfg.multiMove ? 'on' : ''}" id="cb-multi-switch"></div>
                            <span class="cb-dots">⋮</span>
                        </div>
                    </div>

                    <!-- Точность / Сила (ELO) -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.elo}</span><span class="cb-pill-title">Точность (ELO)</span></span>
                            <div class="cb-pill-right">
                                <span class="cb-val" id="cb-elo-val">${cfg.elo}</span>
                                <span class="cb-dots">⋮</span>
                            </div>
                        </div>
                        <div class="cb-slider-row">
                            <input type="range" class="cb-slider" id="cb-elo" min="500" max="3000" step="50" value="${cfg.elo}">
                        </div>
                    </div>

                    <!-- Авто ход -->
                    <div class="cb-pill" id="cb-auto-toggle">
                        <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.auto}</span><span class="cb-pill-title">Авто ход</span></span>
                        <div class="cb-pill-right">
                            <div class="cb-switch ${cfg.autoMove ? 'on' : ''}" id="cb-auto-switch"></div>
                            <span class="cb-dots">⋮</span>
                        </div>
                    </div>

                    <!-- Скорость авто-хода -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.speed}</span><span class="cb-pill-title">Скорость</span></span>
                            <div class="cb-pill-right">
                                <span class="cb-val" id="cb-delay-val">${cfg.autoDelay}мс</span>
                                <span class="cb-dots">⋮</span>
                            </div>
                        </div>
                        <div class="cb-slider-row">
                            <input type="range" class="cb-slider" id="cb-delay" min="50" max="2000" step="50" value="${cfg.autoDelay}">
                        </div>
                    </div>

                    <!-- Движок -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.engine}</span><span class="cb-pill-title">Движок</span></span>
                            <span class="cb-dots">⋮</span>
                        </div>
                        <select class="cb-select" id="cb-engine">
                            <option value="nova" ${cfg.engine==='nova'?'selected':''}>Nova (Human-like)</option>
                            <option value="maia" ${cfg.engine==='maia'?'selected':''}>Maia (Club)</option>
                            <option value="stockfish" ${cfg.engine==='stockfish'?'selected':''}>Stockfish (Full)</option>
                        </select>
                    </div>

                    <!-- Вид подсказки -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.mode}</span><span class="cb-pill-title">Вид подсказки</span></span>
                            <span class="cb-dots">⋮</span>
                        </div>
                        <div class="cb-segments">
                            <button class="cb-seg-btn ${cfg.displayMode==='arrow'?'active':''}" data-mode="arrow">Стрелка</button>
                            <button class="cb-seg-btn ${cfg.displayMode==='square'?'active':''}" data-mode="square">Квадрат</button>
                            <button class="cb-seg-btn ${cfg.displayMode==='both'?'active':''}" data-mode="both">Оба</button>
                        </div>
                    </div>

                    <!-- Цвета подсказки -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.colors}</span><span class="cb-pill-title">Цвета подсказки</span></span>
                            <span class="cb-dots">⋮</span>
                        </div>
                        <div class="cb-color-pair">
                            <div class="cb-color-mini">
                                <span>Стрелка</span>
                                <input type="color" id="cb-arrow-color" value="${cfg.arrowColor}">
                            </div>
                            <div class="cb-color-mini">
                                <span>Квадрат</span>
                                <input type="color" id="cb-square-color" value="${cfg.squareColor}">
                            </div>
                        </div>
                        <div class="cb-presets">
                            <button class="cb-preset-btn" data-preset="violet"><span class="cb-dot" style="background:#a855f7"></span>Фиолет</button>
                            <button class="cb-preset-btn" data-preset="cyan"><span class="cb-dot" style="background:#06b6d4"></span>Неон</button>
                            <button class="cb-preset-btn" data-preset="emerald"><span class="cb-dot" style="background:#10b981"></span>Зелёный</button>
                            <button class="cb-preset-btn" data-preset="crimson"><span class="cb-dot" style="background:#f43f5e"></span>Огонь</button>
                        </div>
                    </div>

                    <!-- Неоновое свечение -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" id="cb-neon-toggle">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.neon}</span><span class="cb-pill-title">Неоновое свечение</span></span>
                            <div class="cb-pill-right">
                                <div class="cb-switch ${cfg.neonGlow?'on':''}" id="cb-neon-switch"></div>
                                <span class="cb-dots">⋮</span>
                            </div>
                        </div>
                        <div class="cb-color-pair">
                            <div class="cb-color-mini">
                                <span>Цвет</span>
                                <input type="color" id="cb-neon-color" value="${cfg.neonColor}">
                            </div>
                            <div class="cb-color-mini" style="flex:1.5;gap:6px;">
                                <span>Сила</span>
                                <input type="range" class="cb-slider" id="cb-neon-power" min="0" max="30" step="1" value="${cfg.neonIntensity}">
                                <span id="cb-neon-val" style="font-weight:700;min-width:18px;text-align:right;">${cfg.neonIntensity}</span>
                            </div>
                        </div>
                    </div>

                    <!-- След дыма при ходе -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" id="cb-trail-toggle">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.trail}</span><span class="cb-pill-title">След дыма при ходе</span></span>
                            <div class="cb-pill-right">
                                <div class="cb-switch ${cfg.trailEnabled?'on':''}" id="cb-trail-switch"></div>
                                <span class="cb-dots">⋮</span>
                            </div>
                        </div>
                        <div class="cb-color-pair">
                            <div class="cb-color-mini">
                                <span>Дым</span>
                                <input type="color" id="cb-trail-color" value="${cfg.trailColor}">
                            </div>
                            <div class="cb-color-mini" style="flex:1.5;gap:6px;">
                                <span>Шлейф</span>
                                <input type="range" class="cb-slider" id="cb-trail-len" min="4" max="24" step="1" value="${cfg.trailLength}">
                                <span id="cb-trail-val" style="font-weight:700;min-width:18px;text-align:right;">${cfg.trailLength}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Диагностика -->
                    <div class="cb-pill-col">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="cb-label-wrap"><span class="cb-icon-box">${ICONS.diag}</span><span class="cb-pill-title">Диагностика системы</span></span>
                            <span class="cb-dots">⋮</span>
                        </div>
                        <div class="cb-diag-grid">
                            <span class="cb-diag-k">Движок:</span><span class="cb-diag-v" id="cb-diag-engine">Загрузка...</span>
                            <span class="cb-diag-k">Доска:</span><span class="cb-diag-v" id="cb-diag-board">Поиск...</span>
                            <span class="cb-diag-k">Очередь:</span><span class="cb-diag-v" id="cb-diag-turn">?</span>
                            <span class="cb-diag-k">FEN:</span><span class="cb-diag-v" id="cb-diag-fen">Нет</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        syncColorInputs();

        // --- Перетаскивание плавающей кнопки ---
        let dragging = false, moved = false, sx, sy, ol, ot;
        const startDrag = (e) => {
            dragging = true; moved = false;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const r = floatBtn.getBoundingClientRect();
            ol = r.left; ot = r.top; sx = clientX; sy = clientY;
            floatBtn.style.right = 'auto'; floatBtn.style.bottom = 'auto';
            floatBtn.style.left = ol + 'px'; floatBtn.style.top = ot + 'px';
        };
        const moveDrag = (e) => {
            if (!dragging) return;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const dx = clientX - sx, dy = clientY - sy;
            if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
            floatBtn.style.left = Math.max(0, Math.min(ol + dx, innerWidth - 52)) + 'px';
            floatBtn.style.top = Math.max(0, Math.min(ot + dy, innerHeight - 52)) + 'px';
            if (e.cancelable) e.preventDefault();
        };
        const endDrag = () => {
            if (!dragging) return;
            dragging = false;
            if (!moved) {
                modal.classList.toggle('open');
                analyze(true);
            } else {
                analyze(true);
            }
        };

        floatBtn.addEventListener('mousedown', startDrag);
        document.addEventListener('mousemove', moveDrag);
        document.addEventListener('mouseup', endDrag);
        floatBtn.addEventListener('touchstart', startDrag, {passive: true});
        document.addEventListener('touchmove', moveDrag, {passive: false});
        document.addEventListener('touchend', endDrag);

        // --- Перетаскивание самого окна меню за шапку ---
        const headerEl = modal.querySelector('.cb-header');
        let modalDrag = false, msx = 0, msy = 0, mol = 0, mot = 0;

        const applySavedModalPos = () => {
            if (typeof cfg.modalLeft === 'number' && typeof cfg.modalTop === 'number') {
                modal.classList.add('custom-pos');
                const maxL = Math.max(0, innerWidth - modal.offsetWidth);
                const maxT = Math.max(0, innerHeight - modal.offsetHeight);
                modal.style.left = Math.max(0, Math.min(cfg.modalLeft, maxL)) + 'px';
                modal.style.top = Math.max(0, Math.min(cfg.modalTop, maxT)) + 'px';
            }
        };

        const startModalDrag = (e) => {
            if (e.target.closest('#cb-close')) return;
            modalDrag = true;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const r = modal.getBoundingClientRect();
            mol = r.left;
            mot = r.top;
            msx = clientX;
            msy = clientY;
            modal.classList.add('custom-pos', 'dragging');
            modal.style.left = mol + 'px';
            modal.style.top = mot + 'px';
        };

        const moveModalDrag = (e) => {
            if (!modalDrag) return;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const dx = clientX - msx;
            const dy = clientY - msy;
            const maxL = Math.max(0, innerWidth - modal.offsetWidth);
            const maxT = Math.max(0, innerHeight - modal.offsetHeight);
            const nextL = Math.max(0, Math.min(mol + dx, maxL));
            const nextT = Math.max(0, Math.min(mot + dy, maxT));
            modal.style.left = nextL + 'px';
            modal.style.top = nextT + 'px';
            cfg.modalLeft = nextL;
            cfg.modalTop = nextT;
            if (e.cancelable) e.preventDefault();
        };

        const endModalDrag = () => {
            if (!modalDrag) return;
            modalDrag = false;
            modal.classList.remove('dragging');
            saveCfg();
        };

        headerEl.addEventListener('mousedown', startModalDrag);
        document.addEventListener('mousemove', moveModalDrag);
        document.addEventListener('mouseup', endModalDrag);
        headerEl.addEventListener('touchstart', startModalDrag, { passive: true });
        document.addEventListener('touchmove', moveModalDrag, { passive: false });
        document.addEventListener('touchend', endModalDrag);
        window.addEventListener('resize', applySavedModalPos);
        applySavedModalPos();

        // --- Обработчики настроек ---
        document.getElementById('cb-close').onclick = () => modal.classList.remove('open');
        document.getElementById('cb-force-btn').onclick = () => analyze(true);

        document.getElementById('cb-multi-toggle').onclick = () => {
            cfg.multiMove = !cfg.multiMove;
            document.getElementById('cb-multi-switch').classList.toggle('on', cfg.multiMove);
            saveCfg(); applyStrength(); analyze(true);
        };

        document.getElementById('cb-elo').oninput = e => {
            cfg.elo = +e.target.value;
            document.getElementById('cb-elo-val').textContent = cfg.elo;
            saveCfg(); applyStrength(); analyze(true);
        };

        document.getElementById('cb-auto-toggle').onclick = () => {
            cfg.autoMove = !cfg.autoMove;
            document.getElementById('cb-auto-switch').classList.toggle('on', cfg.autoMove);
            saveCfg();
            if (cfg.autoMove) analyze(true);
        };

        document.getElementById('cb-delay').oninput = e => {
            cfg.autoDelay = +e.target.value;
            document.getElementById('cb-delay-val').textContent = cfg.autoDelay + 'мс';
            saveCfg();
        };

        document.getElementById('cb-engine').onchange = e => {
            cfg.engine = e.target.value;
            saveCfg(); applyStrength(); analyze(true);
        };

        document.querySelectorAll('[data-mode]').forEach(btn => {
            btn.onclick = () => {
                cfg.displayMode = btn.dataset.mode;
                document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b === btn));
                saveCfg();
                if (lastMoves.length) drawHints(lastMoves);
                else analyze(true);
            };
        });

        document.getElementById('cb-arrow-color').oninput = e => {
            cfg.arrowColor = e.target.value;
            saveCfg();
            if (lastMoves.length) drawHints(lastMoves);
        };
        document.getElementById('cb-square-color').oninput = e => {
            cfg.squareColor = e.target.value;
            saveCfg();
            if (lastMoves.length) drawHints(lastMoves);
        };

        const presets = {
            violet:  { arrow: '#c026d3', square: '#a855f7', neon: '#c026d3', trail: '#a855f7' },
            cyan:    { arrow: '#06b6d4', square: '#22d3ee', neon: '#06b6d4', trail: '#06b6d4' },
            emerald: { arrow: '#10b981', square: '#34d399', neon: '#10b981', trail: '#10b981' },
            crimson: { arrow: '#f43f5e', square: '#fb7185', neon: '#f43f5e', trail: '#f43f5e' }
        };
        document.querySelectorAll('[data-preset]').forEach(btn => {
            btn.onclick = () => {
                const p = presets[btn.dataset.preset];
                if (!p) return;
                cfg.arrowColor = p.arrow;
                cfg.squareColor = p.square;
                cfg.neonColor = p.neon;
                cfg.trailColor = p.trail;
                syncColorInputs();
                saveCfg();
                if (lastMoves.length) drawHints(lastMoves);
                const r = modal.getBoundingClientRect();
                spawnSmokePoint(r.left + r.width / 2, r.top + r.height / 2, 2);
            };
        });

        document.getElementById('cb-neon-toggle').onclick = () => {
            cfg.neonGlow = !cfg.neonGlow;
            document.getElementById('cb-neon-switch').classList.toggle('on', cfg.neonGlow);
            saveCfg();
            if (lastMoves.length) drawHints(lastMoves);
        };

        document.getElementById('cb-neon-color').oninput = e => {
            cfg.neonColor = e.target.value;
            syncColorInputs();
            saveCfg();
            if (lastMoves.length) drawHints(lastMoves);
        };

        document.getElementById('cb-neon-power').oninput = e => {
            cfg.neonIntensity = +e.target.value;
            document.getElementById('cb-neon-val').textContent = cfg.neonIntensity;
            saveCfg();
            if (lastMoves.length) drawHints(lastMoves);
        };

        document.getElementById('cb-trail-toggle').onclick = () => {
            cfg.trailEnabled = !cfg.trailEnabled;
            document.getElementById('cb-trail-switch').classList.toggle('on', cfg.trailEnabled);
            saveCfg();
        };

        document.getElementById('cb-trail-color').oninput = e => {
            cfg.trailColor = e.target.value;
            syncColorInputs();
            saveCfg();
            const r = modal.getBoundingClientRect();
            spawnSmokePoint(r.left + r.width / 2, r.top + r.height / 2, 1.5);
        };

        document.getElementById('cb-trail-len').oninput = e => {
            cfg.trailLength = +e.target.value;
            document.getElementById('cb-trail-val').textContent = cfg.trailLength;
            saveCfg();
        };
    };

    // ================= ОТСЛЕЖИВАНИЕ РУЧНЫХ ХОДОВ ДЛЯ ДЫМА =================
    const bindSmokeToBoardMoves = () => {
        let dragStart = null;
        document.addEventListener('pointerdown', (e) => {
            if (!cfg.trailEnabled) return;
            const board = e.target.closest('wc-chess-board, chess-board, cg-board');
            if (board) dragStart = { x: e.clientX, y: e.clientY };
        }, true);

        document.addEventListener('pointermove', (e) => {
            if (!dragStart || !cfg.trailEnabled) return;
            spawnSmokePoint(e.clientX, e.clientY, 0.7);
        }, true);

        document.addEventListener('pointerup', (e) => {
            if (!dragStart) return;
            const dist = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
            if (dist > 15 && cfg.trailEnabled) {
                spawnSmokePoint(e.clientX, e.clientY, 1.6);
            }
            dragStart = null;
        }, true);
    };

    // ================= АВТОМАТИЧЕСКИЙ ЦИКЛ ОТСЛЕЖИВАНИЯ ДОСКИ =================
    const init = () => {
        injectStyles();
        buildUI();
        initEngine();
        bindSmokeToBoardMoves();

        // Постоянно синхронизируем позицию SVG-оверлея с доской (при скролле/ресайзе)
        const syncOverlayPosition = () => {
            const board = getBoardElement();
            if (hintSvg && board) {
                const r = board.getBoundingClientRect();
                if (r.width > 10) {
                    hintSvg.style.display = 'block';
                    hintSvg.style.left = `${r.left}px`;
                    hintSvg.style.top = `${r.top}px`;
                    hintSvg.style.width = `${r.width}px`;
                    hintSvg.style.height = `${r.height}px`;
                } else {
                    hintSvg.style.display = 'none';
                }
            }
        };
        window.addEventListener('scroll', syncOverlayPosition, true);
        window.addEventListener('resize', syncOverlayPosition);

        // Главный цикл проверки изменений на доске (работает даже если меню закрыто!)
        setInterval(() => {
            syncOverlayPosition();
            if (!isReady || isThinking) return;
            const fen = getFEN();
            if (!fen) return;
            const stateKey = fen.split(' ').slice(0, 2).join(' ');
            if (stateKey !== lastAnalyzedFen) {
                analyze(true);
            }
        }, 700);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
