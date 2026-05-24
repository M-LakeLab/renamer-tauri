import { FolderPicker } from "./components/FolderPicker";
import { RenameConfig } from "./components/RenameConfig";
import { PreviewTable } from "./components/PreviewTable";
import { ExecuteButton } from "./components/ExecuteButton";
import { LogArea } from "./components/LogArea";

import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";

import "./App.css";

export default function App() {
    const [selectedFolder, setSelectedFolder] = useState<string>("");
    const [files, setFiles] = useState<any[]>([]);


    const [renameConfig, setRenameConfig] = useState({
        prefix: "",
        suffix: "",
        start: 1,
        digits: 3,
    });

    async function handleFolderSelect(folderPath: string) {
        setSelectedFolder(folderPath);

        const result = await invoke("list_files", { dir: folderPath });
        setFiles(result as any[]);
    }

    const [isExecuting, setIsExecuting] = useState(false);

    async function handleExecute() {
        if (isExecuting) return;
        setIsExecuting(true);

        await invoke("rename_files", { dir: selectedFolder, config: renameConfig });

        const result = await invoke("list_files", { dir: selectedFolder });
        setFiles(result as any[]);

        setIsExecuting(false);
    }


    return (
        <main className="dark bg-gray-700 min-h-screen text-white p-6">
            <div className="max-w-3xl mx-auto space-y-6">

                {/* タイトル */}
                <header className="text-center space-y-1">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-tran">
                        Bulk Renamer
                    </h1>
                    <p className="text-gray-400">フォルダ内のファイル名を一括変更します</p>
                </header>

                {/* フォルダ選択 */}
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 shadow-md">
                    <FolderPicker onSelect={handleFolderSelect} />

                    {selectedFolder && (
                        <p className="mt-3 text-sm text-gray-400 break-all">
                            選択されたフォルダ：{selectedFolder}
                        </p>
                    )}
                </div>

                {/* Rename 設定 */}
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 shadow-md">
                    <RenameConfig config={renameConfig} onChange={setRenameConfig} />
                </div>

                {/* プレビュー */}
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 shadow-md">
                    <PreviewTable files={files} config={renameConfig} />
                </div>

                {/* 実行 */}
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 shadow-md">
                    <ExecuteButton onExecute={handleExecute} disable={isExecuting} />
                </div>

                {/* ログ */}
                <div className="bg-black border border-green-600 rounded-xl p-4 shadow-lg">
                    <LogArea />
                </div>

            </div>
        </main>
    );
}
