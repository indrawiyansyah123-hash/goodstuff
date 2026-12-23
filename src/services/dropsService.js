import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

/*
SQL schema and public read policy:
create table public.drops (
  id text primary key, title text not null, category text not null, size text not null,
  measurements text, condition text, defect_note text, price integer not null,
  status text not null default 'AVAILABLE', images text[] not null default '{}'
);
alter table public.drops enable row level security;
create policy "Public can read drops" on public.drops
  for select to anon, authenticated using (true);
*/

export async function fetchDrops() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('drops').select('*')

    if (error) {
      throw new Error(`Data katalog gagal dimuat dari Supabase: ${error.message}`)
    }

    if (!Array.isArray(data)) {
      throw new Error('Format data katalog dari Supabase tidak valid.')
    }

    return data.map((item) => ({
      ...item,
      defectNote: item.defectNote ?? item.defect_note ?? '',
    }))
  }

  const response = await fetch('/data/drops.json')
  if (!response.ok) {
    throw new Error(`Data katalog gagal dimuat (${response.status}).`)
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Format data katalog tidak valid.')
  }

  return data
}

export async function uploadThriftImage(file) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Upload foto memerlukan konfigurasi Supabase.')
  }
  if (!(file instanceof File)) {
    throw new Error('File foto tidak valid.')
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
  const filePath = `${crypto.randomUUID()}-${safeName}`
  const { error } = await supabase.storage
    .from('thrift-images')
    .upload(filePath, file, { upsert: false })

  if (error) {
    throw new Error(`Upload foto gagal: ${error.message}`)
  }

  const { data } = supabase.storage.from('thrift-images').getPublicUrl(filePath)
  if (!data.publicUrl) {
    throw new Error('URL publik foto tidak tersedia.')
  }

  return data.publicUrl
}

export async function createDrop(item) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Tambah item memerlukan konfigurasi Supabase.')
  }

  const { data, error } = await supabase.from('drops').insert(item).select('*').single()

  if (error) {
    throw new Error(`Item gagal disimpan: ${error.message}`)
  }

  return {
    ...data,
    defectNote: data.defectNote ?? data.defect_note ?? '',
  }
}

export async function updateDropStatus(id, status) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Ubah status memerlukan konfigurasi Supabase.')
  }

  const { error } = await supabase
    .from('drops')
    .update({ status })
    .eq('id', id)
    .select('id')
    .single()

  if (error) {
    throw new Error(`Status item gagal diubah: ${error.message}`)
  }
}

export async function deleteDrop(id) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Hapus item memerlukan konfigurasi Supabase.')
  }

  const { error } = await supabase
    .from('drops')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) {
    throw new Error(`Item gagal dihapus: ${error.message}`)
  }
}
