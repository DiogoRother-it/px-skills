// Extrai o texto de um PDF (macOS, PDFKit), uma página depois da outra.
// Uso: swift extrair-texto-pdf.swift arquivo.pdf > guia.txt
import Foundation
import PDFKit

guard CommandLine.arguments.count > 1,
      let doc = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1])) else {
    FileHandle.standardError.write("Uso: swift extrair-texto-pdf.swift arquivo.pdf\n".data(using: .utf8)!)
    exit(1)
}
for i in 0..<doc.pageCount {
    print("=== página \(i + 1) ===")
    print(doc.page(at: i)?.string ?? "")
}
