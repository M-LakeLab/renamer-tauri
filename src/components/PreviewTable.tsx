type FileItem = {
    name: string;
}

type RenameConfig = {
    prefix: string;
    suffix: string;
    start: number;
    digits: number;
}

type PreviewTableProps = {
    files: FileItem[];
    config: RenameConfig;
}

export function PreviewTable({ files, config }: PreviewTableProps) {
    if (!files || files.length === 0) {
        return <p className="text-gray-500">フォルダを選択するとファイル一覧が表示されます</p>;
    }

    return (
        <div className="overflow-auto max-h-80 rounded-xl border border-[#30363d]">
            <table className="w-full text-left text-sm">
                <thead className="bg-[#0d1117] text-cyan-400 border-b border-[#30363d]">
                <tr className="bg-green-500">
                    <th className="p-2">Before</th>
                    <th className="p-2">After</th>
                </tr>
                </thead>

                <tbody>
                {files.map((file, i) => {
                    const parts = file.name.split(".");
                    const ext = parts.pop();

                    const num = String(config.start + i).padStart(config.digits, "0");
                    const after = `${config.prefix}${num}${config.suffix}.${ext}`;

                    return (
                        <tr key={i} className="border-b border-[#30363d] hover:bg-[#1f2937] transition">
                            <td className="p-2">{file.name}</td>
                            <td className="p-2 text-cyan-300">{after}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}
