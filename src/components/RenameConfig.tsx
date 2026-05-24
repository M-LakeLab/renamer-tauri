export function RenameConfig({ config, onChange }: { config: any, onChange: (c: any) => void }) {
    // 共通の input クラス（毎回書くと長いので変数化、またはコピペ用）
    const inputClass = "w-full mt-1 bg-gray-900 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 transition-colors placeholder-gray-400";

    // 共通の label クラス
    const labelClass = "block mb-1 text-xs font-medium text-gray-400 uppercase tracking-wider";

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700/50">

            {/* ヘッダーにアイコンを追加して少しリッチに */}
            <h2 className="text-lg font-semibold text-gray-200 mb-5 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Rename 設定
            </h2>

            {/* グリッドレイアウトで整列（上下左右の隙間 gap-6） */}
            <div className="grid grid-cols-2 gap-6">

                {/* Prefix */}
                <div>
                    <label className={labelClass}>Prefix (接頭辞)</label>
                    <input
                        type="text"
                        placeholder="例: img_"
                        className={inputClass}
                        value={config.prefix}
                        onChange={(e) => onChange({ ...config, prefix: e.target.value })}
                    />
                </div>

                {/* Suffix */}
                <div>
                    <label className={labelClass}>Suffix (接尾辞)</label>
                    <input
                        type="text"
                        placeholder="例: _v2"
                        className={inputClass}
                        value={config.suffix}
                        onChange={(e) => onChange({ ...config, suffix: e.target.value })}
                    />
                </div>

                {/* Start Number */}
                <div>
                    <label className={labelClass}>Start (開始番号)</label>
                    <input
                        type="number"
                        min="0"
                        className={inputClass}
                        value={config.start}
                        onChange={(e) => onChange({ ...config, start: parseInt(e.target.value) || 0 })}
                    />
                </div>

                {/* Digits */}
                <div>
                    <label className={labelClass}>Digits (桁数)</label>
                    <input
                        type="number"
                        min="1"
                        max="10"
                        className={inputClass}
                        value={config.digits}
                        onChange={(e) => onChange({ ...config, digits: parseInt(e.target.value) || 1 })}
                    />
                </div>
            </div>
        </div>
    );
}