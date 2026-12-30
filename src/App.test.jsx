import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it('adds an item with the submit button and removes it on click', () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  ReactDOM.render(<App />, div);
  const input = div.querySelector('input');
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setValue.call(input, 'milk');
  input.dispatchEvent(new Event('input', { bubbles: true }));
  div.querySelector('form button').click();
  expect([...div.querySelectorAll('li')].map(li => li.textContent)).toEqual(['milk']);
  div.querySelector('li').click();
  expect(div.querySelectorAll('li').length).toBe(0);
  ReactDOM.unmountComponentAtNode(div);
  div.remove();
});
