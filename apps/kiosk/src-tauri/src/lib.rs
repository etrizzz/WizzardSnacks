use serde::Serialize;

#[derive(Serialize)]
struct ExportResult {
    status: String,
    generated_file: String,
}

#[tauri::command]
fn print_packing_slip(order_id: String) -> String {
    format!("Packing slip sent to network printer for order {}", order_id)
}

#[tauri::command]
fn scan_barcode() -> String {
    "WS-LOT-2026-0001".to_string()
}

#[tauri::command]
fn export_report(report_type: String, date_range: String) -> ExportResult {
    ExportResult {
        status: "ok".to_string(),
        generated_file: format!("reports/{}-{}.csv", report_type, date_range),
    }
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            print_packing_slip,
            scan_barcode,
            export_report
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
