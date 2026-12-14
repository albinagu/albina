import HomeView from "./components/homeView"

// Rebuild the page once a day so the job durations in Experience stay current
export const revalidate = 86400

// The first screen with all section cards closed
export default function Home() {
  return <HomeView open={null} />
}
