import { render } from '@testing-library/react';

import ExamplesPage from './examples';

describe('ExamplesPage', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ExamplesPage />);
    expect(baseElement).toBeTruthy();
  });

  it('should have a title', () => {
    const { getByText } = render(<ExamplesPage />);
    expect(getByText('DevExtreme Examples')).toBeTruthy();
  });
});
