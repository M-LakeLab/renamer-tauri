export function ExecuteButton({ onExecute, disable }: { onExecute: () => void, disable: boolean }) {
    return (
        <button
            onClick={onExecute}
            disabled={disable}
            className={`
                w-full px-4 py-2 rounded-xl
                text-white font-bold text-lg
                transition-all duration-200
                /* disableの状態によってクラスを完全に切り替える */
                ${disable
                ? "bg-gray-500 cursor-not-allowed opacity-50" // 無効時：グレー、カーソル禁止、半透明
                : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 active:scale-95 shadow-lg" // 通常時
            }
            `}
        >
            {/* 処理中はテキストを変更する */}
            {disable ? "処理中..." : "一括変更を実行"}
        </button>
    );
}