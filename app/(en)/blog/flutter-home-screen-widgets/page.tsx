import Read, { Code } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/blog/flutter-home-screen-widgets";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p>At EasyA I built a daily streak with a widget on the iOS and Android home screens. Streaks are a good reason to have a widget: the number is only useful if you see it when you haven&apos;t opened the app.</p>
      <p>This is what I wish I had known at the start. The code here is a simplified example, not EasyA&apos;s.</p>
      <h2>Flutter doesn&apos;t draw it</h2>
      <p>A home screen widget runs outside your app, in a place where the Flutter engine isn&apos;t. On iOS it is a separate extension written in SwiftUI with WidgetKit. On Android it is an app widget, written with RemoteViews or Jetpack Glance. Plan for two small native projects, and for someone on the team who can read them in a year.</p>
      <p>Flutter&apos;s part is to save the data and to say &ldquo;something changed&rdquo;.</p>
      <h2>Passing data across</h2>
      <p>On iOS, the app and the extension can&apos;t see each other&apos;s files. They share a box called an App Group, which must be switched on for both targets with exactly the same identifier. On Android both sides can read the same shared preferences. The <code>home_widget</code> package wraps both:</p>
      <Code>{`
await HomeWidget.setAppGroupId('group.com.example.app');
await HomeWidget.saveWidgetData<int>('streak', 7);
await HomeWidget.saveWidgetData<String>('lastDay', '2026-12-17');
await HomeWidget.updateWidget(
  iOSName: 'StreakWidget',
  androidName: 'StreakWidgetReceiver',
);`}</Code>
      <p>If the iOS widget shows its placeholder forever, check the App Group first. One wrong character and nothing is shared, without any error.</p>
      <h2>The midnight problem</h2>
      <p>Here is the bug every streak widget ships with. The app saves &ldquo;7&rdquo;. The user doesn&apos;t open the app for two days. The widget still proudly says 7, because nothing told it otherwise.</p>
      <p>Don&apos;t save the streak. Save the streak <em>and the last active day</em>, and let the widget work out what is true today. On iOS you can hand the system several versions in advance, each with the moment it becomes valid:</p>
      <Code>{`
func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> Void) {
  let now = Date()
  let midnight = Calendar.current.startOfDay(
    for: Calendar.current.date(byAdding: .day, value: 1, to: now)!)

  let entries = [
    Entry(date: now, state: state(at: now)),
    Entry(date: midnight, state: state(at: midnight)),
  ]
  completion(Timeline(entries: entries, policy: .atEnd))
}`}</Code>
      <p>At midnight the widget changes from &ldquo;done today&rdquo; to &ldquo;not yet&rdquo; by itself, with the app closed. On Android, schedule the same change with WorkManager or an alarm.</p>
      <h2>You don&apos;t decide when it refreshes</h2>
      <p>iOS gives each widget a limited number of reloads a day and spends them as it sees fit. Android won&apos;t run the built-in periodic update more than once every thirty minutes. So a widget that counts seconds by asking for reloads will not work. Use what the system can animate alone, such as SwiftUI&apos;s timer text, or don&apos;t show seconds.</p>
      <h2>Time zones, again</h2>
      <p>Decide whose midnight counts. If the server decides in UTC and the widget decides in local time, they disagree in Algiers every night between midnight and one in the morning. Pick one rule, send the day as a plain date, and use the same rule on the server, in the app and in both widgets.</p>
      <h2>A checklist before release</h2>
      <ul>
        <li>The App Group is in the release provisioning profile, not only the debug one.</li>
        <li>The widget looks right signed out, on first install and with a three-digit number.</li>
        <li>Tapping it opens the right screen, also when the app was fully closed.</li>
        <li>You changed the phone&apos;s date to tomorrow and it did what it should.</li>
        <li>Large text and dark mode don&apos;t cut anything off.</li>
      </ul>
      <p>Is it worth two extra native projects? For something people check daily, yes. For an app they open once a month, spend the time elsewhere.</p>
      <p>If you need this in your app, <a href="/hire-flutter-developer">I do this for a living</a>.</p>
    </Read>
  );
}
