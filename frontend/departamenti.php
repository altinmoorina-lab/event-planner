<?php
declare(strict_types=1);

/**
 * Standalone CRUD for "Departamenti" (grade 6 scope).
 * Uses SQLite so it runs immediately on localhost without extra setup.
 */

$dbDir = __DIR__ . DIRECTORY_SEPARATOR . 'data';
$dbPath = $dbDir . DIRECTORY_SEPARATOR . 'departamenti.sqlite';

if (!is_dir($dbDir)) {
    mkdir($dbDir, 0777, true);
}

$pdo = new PDO('sqlite:' . $dbPath);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

$pdo->exec(
    'CREATE TABLE IF NOT EXISTS departamenti (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        emri_departamentit TEXT NOT NULL,
        numri_zyrave INTEGER NOT NULL CHECK(numri_zyrave >= 0),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )'
);

function clean(string $value): string
{
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}

$message = '';
$error = '';
$editId = isset($_GET['edit']) ? (int) $_GET['edit'] : 0;
$search = isset($_GET['search']) ? trim((string) $_GET['search']) : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    try {
        if ($action === 'create') {
            $emri = trim((string) ($_POST['emri_departamentit'] ?? ''));
            $numri = (int) ($_POST['numri_zyrave'] ?? -1);

            if ($emri === '' || $numri < 0) {
                throw new RuntimeException('Ju lutem plotesoni sakte te dhenat.');
            }

            $stmt = $pdo->prepare(
                'INSERT INTO departamenti (emri_departamentit, numri_zyrave) VALUES (:emri, :numri)'
            );
            $stmt->execute([':emri' => $emri, ':numri' => $numri]);
            $message = 'Departamenti u shtua me sukses.';
        }

        if ($action === 'update') {
            $id = (int) ($_POST['id'] ?? 0);
            $emri = trim((string) ($_POST['emri_departamentit'] ?? ''));
            $numri = (int) ($_POST['numri_zyrave'] ?? -1);

            if ($id <= 0 || $emri === '' || $numri < 0) {
                throw new RuntimeException('Te dhenat per perditesim nuk jane valide.');
            }

            $stmt = $pdo->prepare(
                'UPDATE departamenti SET emri_departamentit = :emri, numri_zyrave = :numri WHERE id = :id'
            );
            $stmt->execute([':emri' => $emri, ':numri' => $numri, ':id' => $id]);
            $message = 'Departamenti u perditesua me sukses.';
            $editId = 0;
        }

        if ($action === 'delete') {
            $id = (int) ($_POST['id'] ?? 0);

            if ($id <= 0) {
                throw new RuntimeException('ID e pavlefshme per fshirje.');
            }

            $stmt = $pdo->prepare('DELETE FROM departamenti WHERE id = :id');
            $stmt->execute([':id' => $id]);
            $message = 'Departamenti u fshi me sukses.';

            if ($editId === $id) {
                $editId = 0;
            }
        }
    } catch (Throwable $th) {
        $error = $th->getMessage();
    }
}

$editingRow = null;
if ($editId > 0) {
    $stmtEdit = $pdo->prepare('SELECT * FROM departamenti WHERE id = :id');
    $stmtEdit->execute([':id' => $editId]);
    $editingRow = $stmtEdit->fetch();
}

$query = 'SELECT * FROM departamenti';
$params = [];

if ($search !== '') {
    $query .= ' WHERE emri_departamentit LIKE :search';
    $params[':search'] = '%' . $search . '%';
}

$query .= ' ORDER BY id DESC';

$stmtList = $pdo->prepare($query);
$stmtList->execute($params);
$rows = $stmtList->fetchAll();
?>
<!doctype html>
<html lang="sq">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Departamenti CRUD</title>
  <style>
    :root {
      --bg: #faf7f2;
      --surface: #fffefb;
      --surface-2: #f5efe6;
      --text: #1c1917;
      --muted: #78716c;
      --primary: #9a3412;
      --primary-hover: #7c2d12;
      --danger: #b91c1c;
      --danger-hover: #991b1b;
      --border: #e7e5e4;
      --shadow: 0 14px 40px rgba(28, 25, 23, 0.08);
      --radius: 16px;
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "DM Sans", Arial, sans-serif;
      color: var(--text);
      background:
        radial-gradient(1200px 600px at 10% -10%, rgba(212, 165, 116, 0.18), transparent 55%),
        radial-gradient(900px 500px at 100% 0%, rgba(154, 52, 18, 0.08), transparent 50%),
        linear-gradient(180deg, #faf7f2 0%, #f5efe6 100%);
      min-height: 100vh;
      padding: 28px 18px 42px;
    }

    .container {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      gap: 18px;
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      padding: 22px;
    }

    h1, h2 {
      margin: 0 0 8px;
      font-family: "Playfair Display", Georgia, serif;
    }

    .sub {
      margin: 0;
      color: var(--muted);
    }

    .grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 16px;
    }

    .group { margin-bottom: 12px; }
    label {
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
      font-weight: 700;
    }

    input[type="text"],
    input[type="number"] {
      width: 100%;
      border: 1px solid var(--border);
      background: var(--surface-2);
      border-radius: 12px;
      padding: 11px 12px;
      outline: none;
    }

    .row { display: grid; grid-template-columns: 1fr 180px; gap: 10px; }
    .btn {
      border: none;
      border-radius: 12px;
      padding: 11px 13px;
      cursor: pointer;
      font-weight: 700;
    }

    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-danger { background: var(--danger); color: #fff; }
    .btn-danger:hover { background: var(--danger-hover); }
    .btn-ghost { background: #292524; color: #fff; text-decoration: none; display: inline-block; }
    .btn-ghost:hover { background: #1c1917; }

    .notice {
      padding: 10px 12px;
      border-radius: 12px;
      margin-bottom: 12px;
      font-size: 14px;
    }
    .ok { background: #ecfccb; color: #365314; border: 1px solid #bef264; }
    .bad { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }

    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px; border-bottom: 1px solid var(--border); text-align: left; font-size: 14px; }
    th { color: var(--muted); text-transform: uppercase; letter-spacing: .05em; font-size: 12px; }

    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .actions form { margin: 0; }
    .inline { display: inline; }

    @media (max-width: 920px) {
      .grid { grid-template-columns: 1fr; }
      .row { grid-template-columns: 1fr; }
      table, thead, tbody, th, td, tr { display: block; }
      thead { display: none; }
      tr { border: 1px solid var(--border); border-radius: 12px; padding: 10px; margin-bottom: 10px; background: #fff; }
      td { border: none; padding: 6px 0; }
      td::before { content: attr(data-label) ": "; font-weight: 700; color: var(--muted); }
    }
  </style>
</head>
<body>
  <main class="container">
    <section class="panel">
      <h1>Departamenti CRUD</h1>
      <p class="sub">Kjo faqe eshte vetem per entitetin Departamenti (nota 6).</p>
    </section>

    <section class="panel">
      <?php if ($message !== ''): ?>
        <div class="notice ok"><?= clean($message) ?></div>
      <?php endif; ?>
      <?php if ($error !== ''): ?>
        <div class="notice bad"><?= clean($error) ?></div>
      <?php endif; ?>

      <div class="grid">
        <form method="post">
          <h2><?= $editingRow ? 'Perditeso Departamentin' : 'Shto Departament te Ri' ?></h2>
          <p class="sub">Ploteso fushat dhe ruaj ndryshimet.</p>

          <div class="group">
            <label for="emri_departamentit">Emri i Departamentit</label>
            <input
              id="emri_departamentit"
              name="emri_departamentit"
              type="text"
              required
              value="<?= clean($editingRow['emri_departamentit'] ?? '') ?>"
              placeholder="p.sh. Informatike"
            >
          </div>

          <div class="group">
            <label for="numri_zyrave">Numri i Zyrave</label>
            <input
              id="numri_zyrave"
              name="numri_zyrave"
              type="number"
              min="0"
              required
              value="<?= clean((string) ($editingRow['numri_zyrave'] ?? '')) ?>"
              placeholder="p.sh. 8"
            >
          </div>

          <?php if ($editingRow): ?>
            <input type="hidden" name="action" value="update">
            <input type="hidden" name="id" value="<?= (int) $editingRow['id'] ?>">
            <button class="btn btn-primary" type="submit">Ruaj Perditesimin</button>
            <a class="btn btn-ghost" href="departamenti.php">Anulo</a>
          <?php else: ?>
            <input type="hidden" name="action" value="create">
            <button class="btn btn-primary" type="submit">Shto Departament</button>
          <?php endif; ?>
        </form>

        <form method="get">
          <h2>Kerko</h2>
          <p class="sub">Filtro sipas emrit te departamentit.</p>
          <div class="row">
            <input
              type="text"
              name="search"
              value="<?= clean($search) ?>"
              placeholder="Kerko departament..."
            >
            <button class="btn btn-primary" type="submit">Kerko</button>
          </div>
          <?php if ($search !== ''): ?>
            <p style="margin-top:10px"><a class="btn btn-ghost" href="departamenti.php">Pastro Filtrin</a></p>
          <?php endif; ?>
        </form>
      </div>
    </section>

    <section class="panel">
      <h2>Lista e Departamenteve</h2>
      <p class="sub">Totali: <?= count($rows) ?> rreshta</p>
      <div style="margin-top: 12px;">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Emri Departamentit</th>
              <th>Numri Zyrave</th>
              <th>Veprime</th>
            </tr>
          </thead>
          <tbody>
            <?php if (count($rows) === 0): ?>
              <tr>
                <td data-label="Info" colspan="4">Nuk ka te dhena.</td>
              </tr>
            <?php else: ?>
              <?php foreach ($rows as $row): ?>
                <tr>
                  <td data-label="ID"><?= (int) $row['id'] ?></td>
                  <td data-label="Emri"><?= clean($row['emri_departamentit']) ?></td>
                  <td data-label="Zyrat"><?= (int) $row['numri_zyrave'] ?></td>
                  <td data-label="Veprime">
                    <div class="actions">
                      <a class="btn btn-ghost" href="departamenti.php?edit=<?= (int) $row['id'] ?>">Edito</a>
                      <form method="post" onsubmit="return confirm('A je i sigurt per fshirje?')">
                        <input type="hidden" name="action" value="delete">
                        <input type="hidden" name="id" value="<?= (int) $row['id'] ?>">
                        <button class="btn btn-danger" type="submit">Fshi</button>
                      </form>
                    </div>
                  </td>
                </tr>
              <?php endforeach; ?>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>
