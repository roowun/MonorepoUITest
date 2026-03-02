import '@testing-library/jest-dom';
import 'vitest-canvas-mock';

if (typeof HTMLCanvasElement.prototype.toDataURL === 'undefined') {
    HTMLCanvasElement.prototype.toDataURL = () => {
        return 'data:image/png;base64,';
    };
}

