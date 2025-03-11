import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclecardComponent } from './vehiclecard.component';

describe('VehiclecardComponent', () => {
  let component: VehiclecardComponent;
  let fixture: ComponentFixture<VehiclecardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehiclecardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehiclecardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
