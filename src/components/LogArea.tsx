export function LogArea() {
    return (
        <div className="h-40 overflow-auto font-mono text-green-400 text-sm">
            {/* 実際は props で流してもOK */}
            <p> Ready...</p>
            <p> Waiting for actions...</p>
        </div>
    );
}
