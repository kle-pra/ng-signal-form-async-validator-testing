import { signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FieldTree, form } from "@angular/forms/signals";
import { asyncValValidator } from "./main";

describe('asyncValValidator', () => {
    let f: FieldTree<string>;
    const model = signal<string>('');
  
    it('should be valid - not working', async () => {
  
      TestBed.runInInjectionContext(() => {
        f = form(model, path => {
            asyncValValidator(path);
        });
      });
  
      model.set('aaaa');
      TestBed.tick();
      
  
      expect(f().valid()).toBeTrue(); // needs fakeAsync to work or Promise.resolve twice
    });

    it('should be valid works workarund', async () => {
  
        TestBed.runInInjectionContext(() => {
          f = form(model, path => {
              asyncValValidator(path);
          });
        });
    
        model.set('aaaa');
        TestBed.tick();
        await Promise.resolve();
        await Promise.resolve(); // workound for fakeAsync + tick()
    
        expect(f().valid()).toBeTrue(); // needs fakeAsync to work or Promise.resolve twice
      });
    
  
  });