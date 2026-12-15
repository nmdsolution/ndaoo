import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App.jsx';

describe('NDAOO', () => {
  it('affiche la marque et le titre', () => {
    render(<App />);
    expect(screen.getAllByAltText('NDAOO').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', {level:1})).toHaveTextContent(/ingénierie logicielle/i);
  });

  it('ouvre le menu mobile et propose de vraies pages', () => {
    render(<App />);
    const nav = screen.getByRole('navigation');
    fireEvent.click(document.querySelector('.header__burger'));
    expect(nav).toHaveClass('is-open');
    expect(within(nav).getByText('Nos services')).toHaveAttribute('href','/services/');
    expect(within(nav).getByText('Blog')).toHaveAttribute('href','/blog/');
    fireEvent.keyDown(nav,{key:'Escape'});
    expect(nav).not.toHaveClass('is-open');
  });

  it('relie trois guides', () => {
    render(<App />);
    expect(document.querySelectorAll('.journal .card[href^="/blog/"]')).toHaveLength(3);
  });

  it('exige les coordonnées et explique la confirmation par courriel', () => {
    render(<App />);
    const form=screen.getByRole('button',{name:'Préparer le courriel'}).form;
    expect(form.checkValidity()).toBe(false);
    fireEvent.change(screen.getByLabelText('Nom'), {target:{value:'Awa'}});
    fireEvent.change(screen.getByLabelText('E-mail'), {target:{value:'awa@test.com'}});
    expect(form.checkValidity()).toBe(true);
    expect(within(form).getByRole('link')).toHaveAttribute('href','mailto:contact@ndaoo.com');
  });
});