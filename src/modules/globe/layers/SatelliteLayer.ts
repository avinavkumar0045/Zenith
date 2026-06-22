import { BaseLayer } from './BaseLayer';
import { GlobeService } from '../services/GlobeService';
import * as Cesium from 'cesium';

export class SatelliteLayer extends BaseLayer {
  private dataSource: Cesium.CustomDataSource;

  constructor() {
    super('satellite-layer', 'Satellites');
    this.dataSource = new Cesium.CustomDataSource(this.name);
  }

  public initialize(): void {
    const viewer = GlobeService.getViewer();
    viewer.dataSources.add(this.dataSource);
  }

  protected onShow(): void {
    this.dataSource.show = true;
  }

  protected onHide(): void {
    this.dataSource.show = false;
  }

  protected onUpdate(time?: any): void {
    // Update satellite positions based on SGP4 propagators here
  }

  public destroy(): void {
    const viewer = GlobeService.getViewer();
    viewer.dataSources.remove(this.dataSource, true);
  }

  // Abstraction for future Satellite Module
  public addSatellite(id: string, name: string, position: Cesium.Cartesian3) {
    this.dataSource.entities.add({
      id,
      name,
      position,
      point: {
        pixelSize: 5,
        color: Cesium.Color.YELLOW,
      }
    });
  }
}
