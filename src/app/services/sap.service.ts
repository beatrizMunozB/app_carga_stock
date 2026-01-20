import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class SapService {
  //private baseUrl = 'http://172.16.1.206:3000/api';
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}


  obtenerSaldosStock(anio: number,mes: number,fechaInventario: string,grupo: string, bodega: string, categoria: string ,  esMuestra: boolean): Observable<any> 
  {
  
    const params = new HttpParams()
    .set('anio', anio)
    .set('mes', mes)
    .set('fechaInventario', fechaInventario)
    .set('grupo', grupo)
    .set('bodega', bodega)
    .set('categoria', categoria)
    .set('esMuestra', esMuestra ? 'true' : 'false');

  //console.log(' Valor de docNum:', docNum); // <-- Asegúrate que no sea undefined o ''
  //const url = `${this.baseUrl}/SaldosStock?Bodega=${CodigoBodega}`;
  const url = `${this.baseUrl}/obtenerSaldosStock`;
  //console.log(' URL generada para obtenerSaldosStock:', url);
  return this.http.get<any>(url, { params });
  }


    obtenerSaldosStockUbicacion(anio: number,mes: number,fechaInventario: string,grupo: string, bodega: string, categoria: string ,  esMuestra: boolean): Observable<any> 
  {
  
    const params = new HttpParams()
    .set('anio', anio)
    .set('mes', mes)
    .set('fechaInventario', fechaInventario)
    .set('grupo', grupo)
    .set('bodega', bodega)
    .set('categoria', categoria)
    .set('esMuestra', esMuestra ? 'true' : 'false');

  //console.log(' Valor de docNum:', docNum); // <-- Asegúrate que no sea undefined o ''
  //const url = `${this.baseUrl}/SaldosStock?Bodega=${CodigoBodega}`;
  const url = `${this.baseUrl}/obtenerSaldosStockUbicacion`;
  //console.log(' URL generada para obtenerSaldosStock:', url);
  return this.http.get<any>(url, { params });
  }



  enviarSaldosStockASQL(datos: any[]) {
  return this.http.post<any>('http://localhost:3000/api/stock-sap', datos);
}



 

}
