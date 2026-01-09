import { Component, EventEmitter, Output } from '@angular/core';
import { BarcodeFormat } from '@zxing/library';

@Component({
  selector: 'app-barcode-scanner',
  standalone: false,
  templateUrl: './barcode-scanner.component.html',
  styleUrl: './barcode-scanner.component.css'
})
export class BarcodeScannerComponent {
  availableDevices: MediaDeviceInfo[] = [];
  selectedDevice: MediaDeviceInfo | undefined  = undefined ;
  formatsEnabled = [BarcodeFormat.CODE_128, BarcodeFormat.EAN_13, BarcodeFormat.QR_CODE];

  @Output() scanSuccess = new EventEmitter<string>();

  constructor() {}
  onCamerasFound(devices: MediaDeviceInfo[]): void {
    this.availableDevices = devices;  
    if (devices.length > 0) {
      this.selectedDevice = devices[0];
    }
  }

  onScanSuccess(result: string): void {
    console.log('Scanned result:', result);
    this.scanSuccess.emit(result);
  }
}
