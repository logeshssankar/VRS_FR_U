import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentedVehComponent } from './rented-veh.component';

describe('RentedVehComponent', () => {
  let component: RentedVehComponent;
  let fixture: ComponentFixture<RentedVehComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentedVehComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentedVehComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
