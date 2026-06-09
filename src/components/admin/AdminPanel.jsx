// components/admin/AdminPanel.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../supabase/supabaseClient';
import { defaultContent } from '../../context/SiteContentContext';
import './AdminPanel.css';

const CATEGORIES = ['Cosmetic', 'Restorative', 'Orthodontics', 'General'];
const BUCKET = 'gallery';

const safeName = (name) =>
    name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/-+/g, '-');

const AdminPanel = () => {
    const [session, setSession] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [tab, setTab] = useState('gallery');

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => setSession(data.session));
        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, newSession) => setSession(newSession)
        );
        return () => listener.subscription.unsubscribe();
    }, []);

    const login = async () => {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            alert(`Login failed: ${error.message}`);
            console.error(error);
        }
    };

    if (!session) {
        return (
            <div className="admin-wrapper">
                <div className="admin-card">
                    <h2 className="admin-title">Admin Login</h2>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="admin-input"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="admin-input"
                    />
                    <button onClick={login} className="admin-button">
                        Login
                    </button>
                </div>
            </div>
        );
    }

    const nav = [
        { key: 'gallery', label: 'Smile Gallery', icon: 'bx bx-images' },
        { key: 'content', label: 'Site Content', icon: 'bx bx-edit-alt' },
    ];
    const current = nav.find((n) => n.key === tab);

    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <span className="admin-brand-mark">
                        <i className="bx bxs-been-here"></i>
                    </span>
                    <div className="admin-brand-text">
                        <strong>Dr. Laurent</strong>
                        <small>Admin panel</small>
                    </div>
                </div>

                <nav className="admin-nav">
                    {nav.map((item) => (
                        <button
                            key={item.key}
                            className={`admin-nav-item ${tab === item.key ? 'active' : ''}`}
                            onClick={() => setTab(item.key)}
                        >
                            <i className={item.icon}></i>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <button
                    className="admin-nav-item admin-nav-logout"
                    onClick={() => supabase.auth.signOut()}
                >
                    <i className="bx bx-log-out"></i>
                    Logout
                </button>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <h1>{current ? current.label : ''}</h1>
                    <span className="admin-user">
                        <i className="bx bx-user-circle"></i>
                        {session.user?.email}
                    </span>
                </header>

                <div className="admin-content">
                    {tab === 'gallery' ? <GalleryManager /> : <ContentEditor />}
                </div>
            </main>
        </div>
    );
};

/* ------------------------- Gallery (before/after) ------------------------- */

const GalleryManager = () => {
    const [beforeFile, setBeforeFile] = useState(null);
    const [afterFile, setAfterFile] = useState(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Cosmetic');
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState([]);

    const load = useCallback(async () => {
        const { data, error } = await supabase
            .from('gallery')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) {
            console.warn('Could not load gallery:', error.message);
            return;
        }
        setItems(data || []);
    }, []);

    useEffect(() => {
        load();
        const channel = supabase
            .channel('admin_gallery')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'gallery' },
                () => load()
            )
            .subscribe();
        return () => supabase.removeChannel(channel);
    }, [load]);

    const uploadOne = async (file, label) => {
        const path = `${Date.now()}_${label}_${safeName(file.name)}`;
        const { error } = await supabase.storage.from(BUCKET).upload(path, file);
        if (error) throw error;
        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
        return { url: data.publicUrl, path };
    };

    const handleUpload = async () => {
        if (!beforeFile || !afterFile) {
            return alert('Please choose both a Before and an After image.');
        }
        if (!title.trim()) return alert('Please add a title.');
        setLoading(true);
        try {
            const before = await uploadOne(beforeFile, 'before');
            const after = await uploadOne(afterFile, 'after');

            const { error } = await supabase.from('gallery').insert({
                title: title.trim(),
                category,
                before_url: before.url,
                before_path: before.path,
                after_url: after.url,
                after_path: after.path,
            });
            if (error) throw error;

            alert('Case added!');
            setBeforeFile(null);
            setAfterFile(null);
            setTitle('');
            document
                .querySelectorAll('.admin-file')
                .forEach((el) => (el.value = ''));
        } catch (err) {
            console.error(err);
            alert(`Upload failed: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (item) => {
        if (!window.confirm(`Delete "${item.title}"?`)) return;
        try {
            const paths = [item.before_path, item.after_path].filter(Boolean);
            if (paths.length) {
                await supabase.storage.from(BUCKET).remove(paths);
            }
            const { error } = await supabase.from('gallery').delete().eq('id', item.id);
            if (error) throw error;
        } catch (err) {
            console.error(err);
            alert(`Delete failed: ${err.message}`);
        }
    };

    return (
        <div className="admin-section">
            <h3 className="admin-subtitle">Add a Before / After case</h3>

            <label className="admin-label">Before image</label>
            <input
                type="file"
                accept="image/*"
                className="admin-input admin-file"
                onChange={(e) => setBeforeFile(e.target.files[0])}
            />

            <label className="admin-label">After image</label>
            <input
                type="file"
                accept="image/*"
                className="admin-input admin-file"
                onChange={(e) => setAfterFile(e.target.files[0])}
            />

            <label className="admin-label">Title</label>
            <input
                type="text"
                placeholder="e.g. Teeth Whitening"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="admin-input"
            />

            <label className="admin-label">Category</label>
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="admin-input"
            >
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                ))}
            </select>

            <button onClick={handleUpload} disabled={loading} className="admin-button">
                {loading ? 'Uploading…' : 'Add Case'}
            </button>

            <h3 className="admin-subtitle">Existing cases ({items.length})</h3>
            {items.length === 0 && (
                <p className="admin-hint">
                    No uploads yet — the site shows placeholder examples until you add real
                    cases.
                </p>
            )}
            <div className="admin-gallery-list">
                {items.map((item) => (
                    <div className="admin-gallery-item" key={item.id}>
                        <div className="admin-thumbs">
                            <img src={item.before_url} alt="before" />
                            <img src={item.after_url} alt="after" />
                        </div>
                        <div className="admin-gallery-meta">
                            <strong>{item.title}</strong>
                            <span>{item.category}</span>
                        </div>
                        <button
                            className="admin-delete"
                            onClick={() => handleDelete(item)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

/* ----------------------------- Site content ------------------------------ */

const ContentEditor = () => {
    const [form, setForm] = useState(defaultContent);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        (async () => {
            const { data, error } = await supabase
                .from('site_content')
                .select('about, services, contact')
                .eq('id', 'main')
                .single();
            if (error) {
                console.warn('Could not load content:', error.message);
            } else if (data) {
                setForm({
                    about: { ...defaultContent.about, ...(data.about || {}) },
                    services:
                        Array.isArray(data.services) && data.services.length
                            ? data.services
                            : defaultContent.services,
                    contact: { ...defaultContent.contact, ...(data.contact || {}) },
                });
            }
            setLoading(false);
        })();
    }, []);

    const setAbout = (k, v) =>
        setForm((f) => ({ ...f, about: { ...f.about, [k]: v } }));
    const setContact = (k, v) =>
        setForm((f) => ({ ...f, contact: { ...f.contact, [k]: v } }));
    const setService = (i, k, v) =>
        setForm((f) => {
            const services = f.services.map((s, idx) =>
                idx === i ? { ...s, [k]: v } : s
            );
            return { ...f, services };
        });

    const save = async () => {
        setSaving(true);
        try {
            const services = form.services.map((s) => ({
                title: s.title,
                description: s.description,
                items: (Array.isArray(s.items) ? s.items : String(s.items).split('\n'))
                    .map((x) => x.trim())
                    .filter(Boolean),
            }));
            const { error } = await supabase
                .from('site_content')
                .upsert({
                    id: 'main',
                    about: form.about,
                    contact: form.contact,
                    services,
                    updated_at: new Date().toISOString(),
                });
            if (error) throw error;
            alert('Saved! The website updates instantly.');
        } catch (err) {
            console.error(err);
            alert(`Save failed: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p className="admin-hint">Loading content…</p>;

    return (
        <div className="admin-section">
            <h3 className="admin-subtitle">About section</h3>
            <label className="admin-label">About text</label>
            <textarea
                rows="5"
                className="admin-input"
                value={form.about.description}
                onChange={(e) => setAbout('description', e.target.value)}
            />
            <label className="admin-label">Experience</label>
            <input
                className="admin-input"
                value={form.about.experienceYears}
                onChange={(e) => setAbout('experienceYears', e.target.value)}
            />
            <label className="admin-label">Happy patients</label>
            <input
                className="admin-input"
                value={form.about.happyPatients}
                onChange={(e) => setAbout('happyPatients', e.target.value)}
            />
            <label className="admin-label">Emergency care</label>
            <input
                className="admin-input"
                value={form.about.emergency}
                onChange={(e) => setAbout('emergency', e.target.value)}
            />

            <h3 className="admin-subtitle">Services</h3>
            {form.services.map((s, i) => (
                <div className="admin-service" key={i}>
                    <label className="admin-label">Service {i + 1} title</label>
                    <input
                        className="admin-input"
                        value={s.title}
                        onChange={(e) => setService(i, 'title', e.target.value)}
                    />
                    <label className="admin-label">Description</label>
                    <input
                        className="admin-input"
                        value={s.description}
                        onChange={(e) => setService(i, 'description', e.target.value)}
                    />
                    <label className="admin-label">List items (one per line)</label>
                    <textarea
                        rows="5"
                        className="admin-input"
                        value={
                            Array.isArray(s.items) ? s.items.join('\n') : s.items || ''
                        }
                        onChange={(e) =>
                            setService(i, 'items', e.target.value.split('\n'))
                        }
                    />
                </div>
            ))}

            <h3 className="admin-subtitle">Contact</h3>
            <label className="admin-label">Email</label>
            <input
                className="admin-input"
                value={form.contact.email}
                onChange={(e) => setContact('email', e.target.value)}
            />
            <label className="admin-label">
                WhatsApp number (digits only, incl. country code)
            </label>
            <input
                className="admin-input"
                value={form.contact.whatsapp}
                onChange={(e) => setContact('whatsapp', e.target.value)}
            />
            <label className="admin-label">Instagram URL</label>
            <input
                className="admin-input"
                value={form.contact.instagram}
                onChange={(e) => setContact('instagram', e.target.value)}
            />
            <label className="admin-label">Facebook URL</label>
            <input
                className="admin-input"
                value={form.contact.facebook}
                onChange={(e) => setContact('facebook', e.target.value)}
            />
            <label className="admin-label">Opening hours</label>
            <input
                className="admin-input"
                value={form.contact.hours}
                onChange={(e) => setContact('hours', e.target.value)}
            />

            <button onClick={save} disabled={saving} className="admin-button">
                {saving ? 'Saving…' : 'Save changes'}
            </button>
        </div>
    );
};

export default AdminPanel;
