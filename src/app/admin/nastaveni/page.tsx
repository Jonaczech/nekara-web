import { db } from "@/lib/db";
import { getSettings } from "@/lib/data";
import { saveSettings } from "@/app/admin/actions";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Konfigurace</div>
          <h1>Nastavení webu</h1>
        </div>
      </div>
      <div className="panel panel-pad">
        <form className="form-stack" action={saveSettings}>
          <div
            className="split-grid"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div className="form-field">
              <label htmlFor="siteName">Název webu</label>
              <input
                id="siteName"
                name="siteName"
                defaultValue={settings.siteName}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="minecraftVersion">Minecraft verze</label>
              <input
                id="minecraftVersion"
                name="minecraftVersion"
                defaultValue={settings.minecraftVersion}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="slogan">Slogan</label>
            <input
              id="slogan"
              name="slogan"
              defaultValue={settings.slogan}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="discordUrl">Discord URL</label>
            <input
              id="discordUrl"
              name="discordUrl"
              type="url"
              defaultValue={settings.discordUrl}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="launcherDownloadUrl">
              Odkaz ke stažení launcheru
            </label>
            <input
              id="launcherDownloadUrl"
              name="launcherDownloadUrl"
              type="text"
              defaultValue={settings.launcherDownloadUrl}
              required
            />
          </div>
          <div
            className="split-grid"
            style={{ gridTemplateColumns: "1fr 140px" }}
          >
            <div className="form-field">
              <label htmlFor="serverIp">Server IP</label>
              <input
                id="serverIp"
                name="serverIp"
                defaultValue={settings.serverIp}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="serverPort">Port</label>
              <input
                id="serverPort"
                name="serverPort"
                type="number"
                min="1"
                max="65535"
                defaultValue={settings.serverPort}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="homepageAnnouncement">
              Oznámení na hlavní stránce
            </label>
            <textarea
              id="homepageAnnouncement"
              name="homepageAnnouncement"
              defaultValue={settings.homepageAnnouncement ?? ""}
              style={{ minHeight: 100 }}
            />
          </div>
          <label className="muted">
            <input
              type="checkbox"
              name="maintenanceMode"
              defaultChecked={settings.maintenanceMode}
            />{" "}
            Údržbový režim
          </label>
          <button className="button" type="submit">
            Uložit nastavení
          </button>
        </form>
      </div>
    </>
  );
}
