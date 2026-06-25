import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toggle } from '@/components/common/Toggle';

describe('Toggle', () => {
  it('renders with aria-checked true when enabled', () => {
    render(<Toggle enabled={true} onChange={() => {}} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('renders with aria-checked false when disabled', () => {
    render(<Toggle enabled={false} onChange={() => {}} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });

  it('renders label when provided', () => {
    render(<Toggle enabled={false} onChange={() => {}} label="Mock Server" />);
    expect(screen.getByText('Mock Server')).toBeInTheDocument();
  });

  it('calls onChange with inverted value on click', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Toggle enabled={false} onChange={onChange} />);
    await user.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('calls onChange with false when currently enabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Toggle enabled={true} onChange={onChange} />);
    await user.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Toggle enabled={false} onChange={onChange} disabled />);
    await user.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('renders disabled state', () => {
    render(<Toggle enabled={false} onChange={() => {}} disabled />);
    expect(screen.getByRole('switch')).toBeDisabled();
  });
});
