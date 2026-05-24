import { open } from "@tauri-apps/plugin-dialog";
import { useState } from "react";

export function FolderPicker({ onSelect }: { onSelect: (path: string) => void }) {
    const [folder, setFolder] = useState("");

    async function pickFolder() {
        const selected = await open({ directory: true, multiple: false });

        if (typeof selected === "string") {
            setFolder(selected);
            onSelect(selected);
        }
    }

    return (
        <div className="space-y-2">
            <button
                onClick={pickFolder}
                className="
          px-4 py-2 rounded-xl
          bg-gradient-to-r from-blue-600 to-cyan-500
          text-white font-semibold
          hover:brightness-110 transition w-full
        "
            >
                フォルダを選ぶ
            </button>

            <div className="text-sm text-gray-400 break-all">{folder}</div>
        </div>
    );
}
