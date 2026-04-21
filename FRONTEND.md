# Frontend Development Guide

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        # Top navigation bar
│   │   ├── Sidebar.tsx       # Left sidebar navigation
│   │   ├── InputPanel.tsx    # Network parameter inputs
│   │   ├── OutputCard.tsx    # Prediction results display
│   │   └── Charts.tsx        # Data visualization charts
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # React entry point
│   ├── api.ts                # API client and types
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML entry point
├── package.json              # Dependencies
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind CSS config
├── postcss.config.js         # PostCSS config
├── tsconfig.json             # TypeScript config
└── tsconfig.node.json        # Node TypeScript config
```

## Setup & Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Build for Production
```bash
npm run build
# Output: dist/
```

### Preview Build
```bash
npm run preview
```

## Component Architecture

### App.tsx (Root Component)
- Manages prediction state and error handling
- Handles API calls to backend
- Passes data to child components
- Health check on mount

### Navbar.tsx
- Application branding
- Backend status indicator
- Fixed at top of page

### Sidebar.tsx
- Navigation menu
- Current page indicator
- System status badge
- Sticky on left side

### InputPanel.tsx
- Network parameter sliders:
  - RSSI (-100 to -20 dBm)
  - Latency (1 to 200 ms)
  - Jitter (0 to 50 ms)
  - Packet Loss (0 to 30%)
- Selection dropdowns:
  - Scenario (Static / Edge)
  - Frequency Band (2.4GHz / 5GHz)
- Numeric input:
  - Number of Clients
- Predict button with loading state

### OutputCard.tsx
- Large scan interval display
- QoS score with progress bar
- Network status with icon
- AI recommendation text
- Empty state when no prediction
- Error message display

### Charts.tsx
- 5 interactive Recharts visualizations:
  1. Latency vs Scan Interval (LineChart)
  2. Jitter vs Scan Interval (LineChart)
  3. Packet Loss vs Scan Interval (LineChart)
  4. QoS Breakdown (BarChart)
  5. Feature Importance (Horizontal BarChart)

## API Integration

### API Client (src/api.ts)
```typescript
// Types
interface PredictionRequest {
  latency: number;
  jitter: number;
  packet_loss: number;
  rssi: number;
  scenario: number;
  band: number;
  clients: number;
}

interface PredictionResponse {
  scan_interval: number;
  qos_score: number;
  network_status: string;
}

// Functions
async function predictScanInterval(data: PredictionRequest): Promise<PredictionResponse>
async function healthCheck(): Promise<boolean>
```

### Backend URL Configuration
In [src/api.ts](src/api.ts#L20):
```typescript
const API_BASE_URL = 'http://127.0.0.1:8000';
```

Change this URL to match your backend location.

## Styling & Design System

### Tailwind CSS
- Dark theme (slate-950 background)
- Responsive grid layouts
- Custom glassmorphism classes

### Custom CSS Classes
In [src/index.css](src/index.css):
- `.glass` - Glassmorphism card effect
- `.glass-sm` - Smaller glass effect
- `.gradient-accent` - Purple-blue gradient
- `.animate-float` - Pulse animation

### Color Palette
```
Primary Blue:    #3b82f6
Secondary Purple: #a855f7
Success Green:   #10b981
Warning Yellow:  #f59e0b
Error Red:       #ef4444
Background:      #03071e (slate-950)
```

### Typography
- Font: System sans-serif stack
- Headings: Bold
- Body: Regular weight
- Sizes: sm (12px), base (16px), lg (18px), xl (20px), 2xl+ (larger)

## State Management

The app uses React hooks for state:

```typescript
// Prediction result from API
const [result, setResult] = useState<PredictionResponse | null>(null);

// Loading state
const [isLoading, setIsLoading] = useState(false);

// Error messages
const [error, setError] = useState<string | null>(null);

// Backend health status
const [isHealthy, setIsHealthy] = useState(false);

// Current input values for charts
const [currentInputs, setCurrentInputs] = useState({...});
```

## Adding New Features

### Add a New Component
1. Create file in `src/components/NewComponent.tsx`
2. Define interface for props
3. Export default React component
4. Import and use in App.tsx

Example:
```typescript
interface NewComponentProps {
  title: string;
  onAction?: () => void;
}

export default function NewComponent({ title, onAction }: NewComponentProps) {
  return <div>{title}</div>;
}
```

### Add New API Endpoint
1. Update [src/api.ts](src/api.ts) with new function:
```typescript
export async function newFunction(): Promise<ResponseType> {
  const response = await apiClient.get<ResponseType>('/endpoint');
  return response.data;
}
```

2. Use in App.tsx or components:
```typescript
const data = await newFunction();
```

### Add New Chart
1. Import chart components from recharts
2. Prepare data in appropriate format
3. Add chart in Charts.tsx
4. Pass required props

Example:
```typescript
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="key" />
    <YAxis />
    <Tooltip />
    <Line dataKey="value" stroke="#3b82f6" />
  </LineChart>
</ResponsiveContainer>
```

## Building & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Outputs optimized files to `dist/` directory.

### Deploy to Static Host (Vercel, Netlify, etc.)
1. Build: `npm run build`
2. Deploy `dist/` folder
3. Ensure backend API is accessible from frontend domain

### Environment Variables
To use environment variables, create `.env` file:
```
VITE_API_URL=http://127.0.0.1:8000
```

Then access in code:
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
```

## Testing

### Manual Testing
1. Start backend: `python main.py`
2. Start frontend: `npm run dev`
3. Test inputs with various parameter combinations
4. Verify charts update correctly
5. Check error handling with invalid inputs

### Browser DevTools
- F12 to open developer tools
- Network tab shows API requests
- Console shows errors and logs
- Elements tab shows DOM structure

## Performance Optimization

### Code Splitting
Vite automatically splits code by routes/components.

### Lazy Loading
Use React.lazy for large components:
```typescript
const Charts = React.lazy(() => import('./components/Charts'));
```

### Memoization
Use useMemo for expensive calculations:
```typescript
const expensiveValue = useMemo(() => calculateValue(), [dependency]);
```

## Common Issues

### CORS Errors
- Backend must have CORS enabled
- Check browser console for specific error
- Verify API URL in [src/api.ts](src/api.ts#L20)

### API Not Responding
- Ensure backend is running
- Check API URL and port
- Verify backend logs for errors

### Styling Issues
- Clear cache: `rm -rf node_modules/.vite`
- Rebuild: `npm run build`
- Check Tailwind config matches src files

### TypeScript Errors
- Clear cache and rebuild
- Check imports use correct file extensions
- Verify types in interfaces

---

Questions? Check the main README.md for more information.
