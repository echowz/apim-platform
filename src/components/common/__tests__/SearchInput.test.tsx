import { render, screen, fireEvent, act } from '@testing-library/react';
import { SearchInput } from '@/components/common/SearchInput';

describe('SearchInput', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders with initial value', () => {
    render(<SearchInput value="initial" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).toHaveValue('initial');
  });

  it('calls onChange after debounce delay', () => {
    const onChange = vi.fn();
    render(<SearchInput value="" onChange={onChange} debounceMs={300} />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
    expect(onChange).not.toHaveBeenCalled();

    act(() => { vi.advanceTimersByTime(300); });
    expect(onChange).toHaveBeenCalledWith('test');
  });

  it('does not call onChange before debounce delay', () => {
    const onChange = vi.fn();
    render(<SearchInput value="" onChange={onChange} debounceMs={300} />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
    act(() => { vi.advanceTimersByTime(200); });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('respects custom debounceMs', () => {
    const onChange = vi.fn();
    render(<SearchInput value="" onChange={onChange} debounceMs={500} />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'a' } });
    act(() => { vi.advanceTimersByTime(300); });
    expect(onChange).not.toHaveBeenCalled();

    act(() => { vi.advanceTimersByTime(200); });
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('renders custom placeholder', () => {
    render(<SearchInput value="" onChange={() => {}} placeholder="Custom search..." />);
    expect(screen.getByPlaceholderText('Custom search...')).toBeInTheDocument();
  });
});
