import { render, screen, fireEvent } from '@testing-library/react';
import ContentWarningModal from '../ContentWarningModal';
import { vi } from 'vitest';

describe('ContentWarningModal', () => {
  it('calls handlers on button clicks', () => {
    const onAccept = vi.fn();
    const onReject = vi.fn();
    render(<ContentWarningModal onAccept={onAccept} onReject={onReject} />);

    fireEvent.click(screen.getByText('Exit'));
    expect(onReject).toHaveBeenCalled();

    fireEvent.click(screen.getByText('I Understand, Continue'));
    expect(onAccept).toHaveBeenCalled();
  });
});
