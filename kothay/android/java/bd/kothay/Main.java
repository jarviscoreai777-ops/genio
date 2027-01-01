package bd.kothay;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Message;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.ValueCallback;
import android.webkit.WebBackForwardList;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/**
 * The site in a window of its own. The phone does what a page cannot: it asks for the location, lets people choose photos and videos, and
 * opens calls, WhatsApp and maps in their own apps. Everything else is the site, so the app needs no new version when the site changes.
 */
public class Main extends Activity {
    private static final int FILES = 1, PLACE = 2;

    /** The address of the site. A test copy carries the first page inside (assets/www) and shows that at an address that does not exist. */
    private String home, host;
    private boolean inside;

    private FrameLayout frame;
    /** The site, and on top of it a page that it opened beside itself, such as the rules that are read while a form is being filled in. */
    private WebView web, top;
    private ValueCallback<Uri[]> files;
    private GeolocationPermissions.Callback place;
    private String placeFor;
    private View film;
    private WebChromeClient.CustomViewCallback filmEnd;
    private final Phone phone = new Phone();

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        home = getString(R.string.site);
        inside = home.isEmpty();
        if (inside) home = "https://kothay.invalid/";
        host = Uri.parse(home).getHost();

        frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.TRANSPARENT);
        web = window();
        setContentView(frame);
        keepOffTheBars();
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, false);
        WebView.setWebContentsDebuggingEnabled(inside);

        if (Build.VERSION.SDK_INT >= 33) Back.listen(this);
        if (saved == null || web.restoreState(saved) == null) {
            String to = linked(getIntent());
            web.loadUrl(to == null ? home : to);
        }
    }

    /** A link was pressed while the app was open. What was there before stays one step back. */
    @Override
    protected void onNewIntent(Intent next) {
        super.onNewIntent(next);
        String to = linked(next);
        if (to == null) return;
        if (film != null) phone.onHideCustomView();
        closeTop();
        web.loadUrl(to);
    }

    /** The page of the site that a link asks for. It is put together anew from our own address, so that no other app can open a strange page in here. */
    private String linked(Intent by) {
        Uri to = Intent.ACTION_VIEW.equals(by.getAction()) ? by.getData() : null;
        if (to == null || !host.equals(to.getHost())) return null;
        return Uri.parse(home).buildUpon().encodedPath(to.getEncodedPath()).encodedQuery(to.getEncodedQuery()).encodedFragment(to.getEncodedFragment()).toString();
    }

    private WebView window() {
        WebView web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(phone);
        frame.addView(web, new FrameLayout.LayoutParams(-1, -1));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false); // as in Chrome: a video without sound may start by itself
        s.setAllowFileAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " KothayApp/1");
        s.setSupportMultipleWindows(true);
        return web;
    }

    /** Since Android 15 a window reaches under the clock and the buttons of the phone. The page stays between them, and above the keyboard. */
    private void keepOffTheBars() {
        if (Build.VERSION.SDK_INT < 30) return;
        getWindow().setDecorFitsSystemWindows(false);
        frame.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                android.graphics.Insets b = film != null ? android.graphics.Insets.NONE
                        : in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return WindowInsets.CONSUMED;
            }
        });
    }

    /** Back closes the video, then the page on top, then goes one page back, then leaves the app. */
    void back() {
        if (film != null) phone.onHideCustomView();
        else if (top != null) {
            // The empty page that a new window starts with is no page to go back to
            WebBackForwardList was = top.copyBackForwardList();
            int at = was.getCurrentIndex();
            if (at > 0 && !"about:blank".equals(was.getItemAtIndex(at - 1).getUrl())) top.goBack();
            else closeTop();
        }
        else if (web.canGoBack()) web.goBack();
        else moveTaskToBack(true);
    }

    private void closeTop() {
        if (top == null) return;
        frame.removeView(top);
        top.destroy();
        top = null;
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        back();
    }

    /** Apart, because older phones do not know these names. */
    private static final class Back {
        static void listen(final Main main) {
            main.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, new OnBackInvokedCallback() {
                @Override
                public void onBackInvoked() {
                    main.back();
                }
            });
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
        CookieManager.getInstance().flush();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        closeTop();
        frame.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    /** Opens an address in the app that is made for it: a call, a chat, a map, a mail, or another site. */
    private void outside(Uri to) {
        String kind = to.getScheme() == null ? "" : to.getScheme().toLowerCase(java.util.Locale.ROOT);
        if (!kind.equals("https") && !kind.equals("http") && !kind.equals("tel") && !kind.equals("mailto") && !kind.equals("geo")) return;
        try {
            startActivity(new Intent(kind.equals("tel") ? Intent.ACTION_DIAL : Intent.ACTION_VIEW, to).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, R.string.no_app, Toast.LENGTH_SHORT).show();
        }
    }

    private final class Pages extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest ask) {
            Uri to = ask.getUrl();
            if (!ask.isForMainFrame()) return false;
            if ("https".equals(to.getScheme()) && host.equals(to.getHost())) return false;
            outside(to);
            if (v == top && top.copyBackForwardList().getSize() == 0) {
                v.post(new Runnable() {
                    @Override
                    public void run() {
                        closeTop();
                    }
                });
            }
            return true;
        }

        /** From now on nothing but green stands behind the page. */
        @Override
        public void onPageCommitVisible(WebView v, String url) {
            frame.setBackgroundColor(getColor(R.color.green));
        }

        /** The phone took the memory of the page for something else: start again instead of closing. */
        @Override
        public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail why) {
            recreate();
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest ask) {
            Uri at = ask.getUrl();
            return inside && host.equals(at.getHost()) ? packed(at.getPath()) : null;
        }

        @Override
        public void onReceivedError(WebView v, WebResourceRequest ask, WebResourceError e) {
            if (!ask.isForMainFrame()) return;
            // The page of the site for "no internet" is on the phone after the first visit; this one is for before that
            String to = ask.getUrl().toString();
            v.loadDataWithBaseURL(to, read("offline.html"), "text/html", "utf-8", to);
        }
    }

    private String read(String name) {
        try (java.util.Scanner in = new java.util.Scanner(getAssets().open(name), "UTF-8").useDelimiter("\\A")) {
            return in.hasNext() ? in.next() : "";
        } catch (IOException e) {
            return "";
        }
    }

    /** A file of the test copy, given back as a web server would. */
    private WebResourceResponse packed(String path) {
        String name = path == null || path.equals("/") ? "index.html" : path.substring(1), ext = name.substring(name.lastIndexOf('.') + 1), type = TYPES.get(ext);
        Map<String, String> head = new HashMap<>();
        head.put("Cache-Control", "no-cache");
        try {
            if (name.contains("..") || type == null) throw new IOException();
            return new WebResourceResponse(type, type.startsWith("text/") ? "utf-8" : null, 200, "OK", head, getAssets().open("www/" + name));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
    }

    private static final Map<String, String> TYPES = new HashMap<>();
    static {
        String[] all = {"html", "text/html", "js", "text/javascript", "mjs", "text/javascript", "css", "text/css", "json", "application/json", "svg", "image/svg+xml", "webp", "image/webp",
                "png", "image/png", "jpg", "image/jpeg", "avif", "image/avif", "woff2", "font/woff2", "wasm", "application/wasm", "mp4", "video/mp4", "txt", "text/plain", "webmanifest", "application/manifest+json"};
        for (int i = 0; i < all.length; i += 2) TYPES.put(all[i], all[i + 1]);
    }

    private final class Phone extends WebChromeClient {
        @Override
        public boolean onCreateWindow(WebView v, boolean dialog, boolean pressed, Message say) {
            if (!pressed) return false;
            closeTop();
            top = window();
            ((WebView.WebViewTransport) say.obj).setWebView(top);
            say.sendToTarget();
            return true;
        }

        @Override
        public void onCloseWindow(WebView v) {
            if (v == top) closeTop();
        }

        /** A page that wants to know where the phone is: the phone asks its owner, once. */
        @Override
        public void onGeolocationPermissionsShowPrompt(String from, GeolocationPermissions.Callback say) {
            if (!host.equals(Uri.parse(from).getHost())) {
                say.invoke(from, false, false);
            } else if (mayLocate()) {
                say.invoke(from, true, false);
            } else {
                place = say;
                placeFor = from;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, PLACE);
            }
        }

        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> say, FileChooserParams what) {
            if (files != null) files.onReceiveValue(null);
            files = say;
            boolean many = what.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE;
            // A page may name several kinds, such as photos and videos. The phone wants one kind and the list beside it
            String[] kinds = what.getAcceptTypes();
            java.util.ArrayList<String> clean = new java.util.ArrayList<>();
            for (String k : kinds) for (String one : k.split(",")) if (one.trim().contains("/")) clean.add(one.trim());
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(clean.size() == 1 ? clean.get(0) : "*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, many);
            if (clean.size() > 1) pick.putExtra(Intent.EXTRA_MIME_TYPES, clean.toArray(new String[0]));
            try {
                startActivityForResult(pick, FILES);
            } catch (ActivityNotFoundException e) {
                files = null;
                return false;
            }
            return true;
        }

        /** A video over the whole screen. */
        @Override
        public void onShowCustomView(View v, CustomViewCallback end) {
            if (film != null) {
                end.onCustomViewHidden();
                return;
            }
            film = v;
            filmEnd = end;
            v.setBackgroundColor(Color.BLACK);
            web.setVisibility(View.INVISIBLE);
            frame.addView(v, new FrameLayout.LayoutParams(-1, -1));
            frame.requestApplyInsets();
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        }

        @Override
        public void onHideCustomView() {
            if (film == null) return;
            frame.removeView(film);
            film = null;
            web.setVisibility(View.VISIBLE);
            frame.requestApplyInsets();
            getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            filmEnd.onCustomViewHidden();
            filmEnd = null;
        }
    }

    private boolean mayLocate() {
        return checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int what, String[] names, int[] said) {
        if (what != PLACE || place == null) return;
        place.invoke(placeFor, mayLocate(), false);
        place = null;
    }

    @Override
    protected void onActivityResult(int what, int ok, Intent got) {
        if (what != FILES || files == null) return;
        Uri[] all = null;
        if (ok == RESULT_OK && got != null) {
            if (got.getClipData() != null) {
                all = new Uri[got.getClipData().getItemCount()];
                for (int i = 0; i < all.length; i++) all[i] = got.getClipData().getItemAt(i).getUri();
            } else if (got.getData() != null) all = new Uri[]{got.getData()};
        }
        files.onReceiveValue(all);
        files = null;
    }
}
