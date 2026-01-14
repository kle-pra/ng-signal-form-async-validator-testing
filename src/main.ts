import { Component, resource } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SchemaPath, validateAsync } from '@angular/forms/signals';

export const asyncValValidator = (field: SchemaPath<string>) => {
  validateAsync(field, {
    params: ({ value }) => value(),
    factory: (value) =>
      resource({
        params: value,
        loader: ({ params: value }) =>
          value.length > 3 ? Promise.resolve(true) : Promise.resolve(false),
      }),
    onError: (_e) => ({ kind: 'networkError', message: 'Could not validate' }),
    onSuccess: (isValid) =>
      !isValid ? { kind: 'invalid', message: 'Invalid value' } : null,
  });
};

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
